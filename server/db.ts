import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { SCREENING_QUESTIONS, MILESTONES, STIMULATION_ACTIVITIES, REFERRAL_RESOURCES } from './content';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_FILE = path.join(__dirname, 'db.json');

// Interface structures
export interface DBUser {
  id: string;
  name: string;
  email: string;
  role: 'primary' | 'invited';
  activePackage: 'trial' | 'starter' | 'premium';
  createdAt: string;
}

export interface DBChild {
  id: string;
  userId: string;
  name: string;
  birthDate: string; // YYYY-MM-DD
  gender?: 'L' | 'P';
  homeLanguage: string;
}

export interface DBScreeningSession {
  id: string;
  childId: string;
  date: string;
  ageInMonths: number;
  answers: { [questionId: string]: 'ya' | 'belum' | 'kadang' };
  scores: {
    reseptif: { yesCount: number; total: number; score: number };
    ekspresif: { yesCount: number; total: number; score: number };
    sosial: { yesCount: number; total: number; score: number };
    artikulasi?: { yesCount: number; total: number; score: number };
  };
  overallStatus: 'Sesuai Usia' | 'Perlu Dipantau' | 'Red Flag';
}

export interface DBChildMilestone {
  childId: string;
  milestoneId: string;
  status: 'tercapai' | 'belum' | 'proses';
  updatedAt: string;
}

export interface DBActivityLog {
  id: string;
  childId: string;
  activityId: string;
  date: string;
  status: 'selesai' | 'lewati' | 'ulangi';
  markedBy: string; // userId
}

export interface DBMessage {
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface DBAIChat {
  id: string;
  childId: string;
  userId: string;
  messages: DBMessage[];
  redFlagDetected: boolean;
  updatedAt: string;
}

interface DBStructure {
  users: DBUser[];
  children: DBChild[];
  screeningSessions: DBScreeningSession[];
  childMilestones: DBChildMilestone[];
  activityLogs: DBActivityLog[];
  aiChats: DBAIChat[];
}

const DEFAULT_DB: DBStructure = {
  users: [
    {
      id: 'default_user_1',
      name: 'Ibu Budi',
      email: 'budi.parent@gmail.com',
      role: 'primary',
      activePackage: 'trial',
      createdAt: new Date().toISOString(),
    }
  ],
  children: [
    {
      id: 'default_child_1',
      userId: 'default_user_1',
      name: 'Budi',
      birthDate: new Date(Date.now() - 18 * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 18 months old
      gender: 'L',
      homeLanguage: 'Bahasa Indonesia'
    }
  ],
  screeningSessions: [],
  childMilestones: [],
  activityLogs: [],
  aiChats: []
};

// Helper: Read DB from file
function readDB(): DBStructure {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(DEFAULT_DB, null, 2), 'utf-8');
      return JSON.parse(JSON.stringify(DEFAULT_DB));
    }
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Failed to read database file, returning default db:', error);
    return DEFAULT_DB;
  }
}

// Helper: Write DB to file
function writeDB(data: DBStructure): void {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Failed to write database file:', error);
  }
}

export const dbService = {
  // --- USERS ---
  async getUser(id: string): Promise<DBUser | undefined> {
    const db = readDB();
    return db.users.find(u => u.id === id);
  },

  async createUser(user: Omit<DBUser, 'id' | 'createdAt'>): Promise<DBUser> {
    const db = readDB();
    const newUser: DBUser = {
      ...user,
      id: 'usr_' + Math.random().toString(36).substring(2, 11),
      createdAt: new Date().toISOString()
    };
    db.users.push(newUser);
    writeDB(db);
    return newUser;
  },

  async updateUserPackage(userId: string, activePackage: 'trial' | 'starter' | 'premium'): Promise<DBUser | null> {
    const db = readDB();
    const userIndex = db.users.findIndex(u => u.id === userId);
    if (userIndex === -1) return null;
    db.users[userIndex].activePackage = activePackage;
    writeDB(db);
    return db.users[userIndex];
  },

  // --- CHILDREN ---
  async getChild(id: string): Promise<DBChild | undefined> {
    const db = readDB();
    return db.children.find(c => c.id === id);
  },

  async getChildrenByUserId(userId: string): Promise<DBChild[]> {
    const db = readDB();
    return db.children.filter(c => c.userId === userId);
  },

  async createChild(child: Omit<DBChild, 'id'>): Promise<DBChild> {
    const db = readDB();
    const newChild: DBChild = {
      ...child,
      id: 'chd_' + Math.random().toString(36).substring(2, 11)
    };
    db.children.push(newChild);
    
    // Seed initial milestones for this child based on age Group
    const ageInMonths = this.calculateAgeInMonths(newChild.birthDate);
    const relevantMilestones = MILESTONES.filter(m => m.ageGroup <= ageInMonths);
    for (const m of relevantMilestones) {
      db.childMilestones.push({
        childId: newChild.id,
        milestoneId: m.id,
        status: 'proses',
        updatedAt: new Date().toISOString()
      });
    }

    writeDB(db);
    return newChild;
  },

  calculateAgeInMonths(birthDate: string): number {
    const today = new Date();
    const birth = new Date(birthDate);
    let months = (today.getFullYear() - birth.getFullYear()) * 12 + (today.getMonth() - birth.getMonth());
    // Adjust for day of the month
    if (today.getDate() < birth.getDate()) {
      months--;
    }
    return Math.max(0, months);
  },

  // --- SCREENING ---
  async getScreeningSessionsByChildId(childId: string): Promise<DBScreeningSession[]> {
    const db = readDB();
    return db.screeningSessions.filter(s => s.childId === childId).sort((a,b) => b.date.localeCompare(a.date));
  },

  async createScreeningSession(
    childId: string, 
    answers: { [questionId: string]: 'ya' | 'belum' | 'kadang' }
  ): Promise<DBScreeningSession> {
    const db = readDB();
    const child = db.children.find(c => c.id === childId);
    if (!child) throw new Error('Child not found');
    
    const ageInMonths = this.calculateAgeInMonths(child.birthDate);
    
    // Find screening group. We group questions by age threshold.
    // E.g., if age is 15 months, we get the closest screening age group (like 12 months).
    // Let's determine the exact group based on logic:
    // Groups: 6, 12, 18, 24, 36 (3yo), 48 (4yo), 60 (5yo), 72 (6yo), 84 (7yo)
    const screeningAgeGroups = [6, 12, 18, 24, 36, 48, 60, 72, 84];
    let matchedAgeGroup = 6;
    for (const g of screeningAgeGroups) {
      if (ageInMonths >= g) {
        matchedAgeGroup = g;
      } else {
        break;
      }
    }

    // Get questions for this group
    const groupQuestions = SCREENING_QUESTIONS.filter(q => q.ageGroup === matchedAgeGroup);
    
    // Calculate domain scores
    const scores: DBScreeningSession['scores'] = {
      reseptif: { yesCount: 0, total: 0, score: 0 },
      ekspresif: { yesCount: 0, total: 0, score: 0 },
      sosial: { yesCount: 0, total: 0, score: 0 }
    };

    let hasArticulation = false;
    let articulationScore = { yesCount: 0, total: 0, score: 0 };

    for (const q of groupQuestions) {
      const answer = answers[q.id] || 'belum';
      const yesValue = answer === 'ya' ? 1 : (answer === 'kadang' ? 0.5 : 0);
      
      if (q.domain === 'artikulasi') {
        hasArticulation = true;
        articulationScore.total++;
        if (answer === 'ya') articulationScore.yesCount += 1;
        else if (answer === 'kadang') articulationScore.yesCount += 0.5;
      } else {
        scores[q.domain].total++;
        scores[q.domain].yesCount += yesValue;
      }
    }

    // Compute average scores (percentage of 'ya')
    for (const dom of ['reseptif', 'ekspresif', 'sosial'] as const) {
      const domain = scores[dom];
      domain.score = domain.total > 0 ? (domain.yesCount / domain.total) * 100 : 100;
    }

    if (hasArticulation) {
      articulationScore.score = (articulationScore.yesCount / articulationScore.total) * 100;
      scores.artikulasi = articulationScore;
    }

    // Determine status
    // Rule:
    // - Red Flag: Any domain has a score < 30%, OR a specific red flag question is answered 'belum' (e.g., social/pragmatic pointing at 12m, eye contact at 18m).
    // - Perlu Dipantau: Any domain is between 30% and 75%.
    // - Sesuai Usia: All domains >= 75%.
    let overallStatus: DBScreeningSession['overallStatus'] = 'Sesuai Usia';
    
    const allDomainScores = [scores.reseptif.score, scores.ekspresif.score, scores.sosial.score];
    if (scores.artikulasi) allDomainScores.push(scores.artikulasi.score);

    const minScore = Math.min(...allDomainScores);

    // Let's add specific red-flag checks:
    // - e.g., If child is 12m+ and q_12_sos_1 (pointing) is "belum", or q_18_sos_1 (eye contact) is "belum"
    let triggeredRedFlag = false;
    if (answers['q_12_sos_1'] === 'belum' && matchedAgeGroup === 12) triggeredRedFlag = true;
    if (answers['q_18_sos_1'] === 'belum' && matchedAgeGroup === 18) triggeredRedFlag = true;
    if (answers['q_24_exp_1'] === 'belum' && matchedAgeGroup === 24) triggeredRedFlag = true; // no 2-word phrase at 24m is a clinical red flag

    if (minScore < 35 || triggeredRedFlag) {
      overallStatus = 'Red Flag';
    } else if (minScore < 75) {
      overallStatus = 'Perlu Dipantau';
    }

    // Create session
    const session: DBScreeningSession = {
      id: 'scr_' + Math.random().toString(36).substring(2, 11),
      childId,
      date: new Date().toISOString(),
      ageInMonths,
      answers,
      scores,
      overallStatus
    };

    db.screeningSessions.push(session);

    // Also update milestones based on answers!
    // If user answered 'ya' to a screening question, we mark the corresponding milestone as 'tercapai'.
    // If 'kadang', we mark as 'proses'.
    // If 'belum', we mark as 'belum'.
    for (const q of groupQuestions) {
      const ans = answers[q.id] || 'belum';
      // Find corresponding milestone. We can match by domain and approximate description or a naming convention
      // Let's match by domain. To be simple, we look for milestones of this age group and domain.
      const mMatch = MILESTONES.find(m => m.ageGroup === matchedAgeGroup && m.domain === q.domain);
      if (mMatch) {
        const milestoneIndex = db.childMilestones.findIndex(
          cm => cm.childId === childId && cm.milestoneId === mMatch.id
        );
        const status = ans === 'ya' ? 'tercapai' : (ans === 'kadang' ? 'proses' : 'belum');
        if (milestoneIndex > -1) {
          db.childMilestones[milestoneIndex].status = status;
          db.childMilestones[milestoneIndex].updatedAt = new Date().toISOString();
        } else {
          db.childMilestones.push({
            childId,
            milestoneId: mMatch.id,
            status,
            updatedAt: new Date().toISOString()
          });
        }
      }
    }

    writeDB(db);
    return session;
  },

  // --- MILESTONES ---
  async getChildMilestones(childId: string): Promise<DBChildMilestone[]> {
    const db = readDB();
    return db.childMilestones.filter(cm => cm.childId === childId);
  },

  async updateChildMilestoneStatus(childId: string, milestoneId: string, status: 'tercapai' | 'belum' | 'proses'): Promise<DBChildMilestone | null> {
    const db = readDB();
    let milestone = db.childMilestones.find(cm => cm.childId === childId && cm.milestoneId === milestoneId);
    if (!milestone) {
      // Ensure milestone exists in content
      const mContent = MILESTONES.find(m => m.id === milestoneId);
      if (!mContent) return null;
      milestone = {
        childId,
        milestoneId,
        status,
        updatedAt: new Date().toISOString()
      };
      db.childMilestones.push(milestone);
    } else {
      milestone.status = status;
      milestone.updatedAt = new Date().toISOString();
    }
    writeDB(db);
    return milestone;
  },

  // --- STIMULATION ACTIVITIES ---
  async getDailyActivity(childId: string): Promise<{ activity: any; log?: DBActivityLog } | null> {
    const db = readDB();
    const child = db.children.find(c => c.id === childId);
    if (!child) return null;

    const ageInMonths = this.calculateAgeInMonths(child.birthDate);
    
    // Find activities matching child's age range
    const matchingActivities = STIMULATION_ACTIVITIES.filter(
      act => ageInMonths >= act.ageMin && ageInMonths <= act.ageMax
    );

    if (matchingActivities.length === 0) return null;

    // Get child's activity logs for today/recently
    const childLogs = db.activityLogs.filter(log => log.childId === childId);
    const completedIds = childLogs.filter(l => l.status === 'selesai').map(l => l.activityId);

    // Filter out completed activities to find uncompleted ones
    let availableActivities = matchingActivities.filter(act => !completedIds.includes(act.id));
    
    // If all are completed, reset and allow reuse
    if (availableActivities.length === 0) {
      availableActivities = matchingActivities;
    }

    // Pick an activity. To make it deterministic or cycling, pick based on the day of the year or random.
    const dayOfYear = Math.floor(Date.now() / (24 * 60 * 60 * 1000));
    const chosenActivity = availableActivities[dayOfYear % availableActivities.length];

    // Check if there is a log for this activity today
    const todayStr = new Date().toISOString().split('T')[0];
    const todayLog = childLogs.find(log => log.activityId === chosenActivity.id && log.date.startsWith(todayStr));

    return {
      activity: chosenActivity,
      log: todayLog
    };
  },

  async logActivityStatus(
    childId: string, 
    activityId: string, 
    status: 'selesai' | 'lewati' | 'ulangi',
    userId: string
  ): Promise<DBActivityLog> {
    const db = readDB();
    const todayStr = new Date().toISOString().split('T')[0];

    // Check if log exists for today
    const logIndex = db.activityLogs.findIndex(
      l => l.childId === childId && l.activityId === activityId && l.date.startsWith(todayStr)
    );

    if (logIndex > -1) {
      db.activityLogs[logIndex].status = status;
      db.activityLogs[logIndex].markedBy = userId;
      writeDB(db);
      return db.activityLogs[logIndex];
    } else {
      const newLog: DBActivityLog = {
        id: 'log_' + Math.random().toString(36).substring(2, 11),
        childId,
        activityId,
        date: new Date().toISOString(),
        status,
        markedBy: userId
      };
      db.activityLogs.push(newLog);
      writeDB(db);
      return newLog;
    }
  },

  async getActivityLogsByChildId(childId: string): Promise<DBActivityLog[]> {
    const db = readDB();
    return db.activityLogs.filter(l => l.childId === childId);
  },

  // --- AI CHAT ---
  async getAIChat(childId: string, userId: string): Promise<DBAIChat> {
    const db = readDB();
    let chat = db.aiChats.find(c => c.childId === childId && c.userId === userId);
    if (!chat) {
      chat = {
        id: 'chat_' + Math.random().toString(36).substring(2, 11),
        childId,
        userId,
        messages: [],
        redFlagDetected: false,
        updatedAt: new Date().toISOString()
      };
      db.aiChats.push(chat);
      writeDB(db);
    }
    return chat;
  },

  async addAIChatMessage(
    chatId: string, 
    message: DBMessage,
    redFlagDetected: boolean = false
  ): Promise<DBAIChat | null> {
    const db = readDB();
    const chatIndex = db.aiChats.findIndex(c => c.id === chatId);
    if (chatIndex === -1) return null;

    db.aiChats[chatIndex].messages.push(message);
    db.aiChats[chatIndex].updatedAt = new Date().toISOString();
    if (redFlagDetected) {
      db.aiChats[chatIndex].redFlagDetected = true;
    }
    writeDB(db);
    return db.aiChats[chatIndex];
  }
};
