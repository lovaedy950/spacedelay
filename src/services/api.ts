// API client service with local state fallback if backend server is not running

import { Question, Milestone, StimulationActivity, ReferralResource } from '../../server/content';

const API_BASE_URL = 'http://localhost:5000/api';

export interface Child {
  id: string;
  userId: string;
  name: string;
  birthDate: string;
  gender?: 'L' | 'P';
  homeLanguage: string;
  ageInMonths?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'primary' | 'invited';
  activePackage: 'trial' | 'starter' | 'premium';
  createdAt: string;
}

export interface ScreeningSession {
  id: string;
  childId: string;
  date: string;
  ageInMonths: number;
  answers: { [key: string]: 'ya' | 'belum' | 'kadang' };
  scores: {
    reseptif: { yesCount: number; total: number; score: number };
    ekspresif: { yesCount: number; total: number; score: number };
    sosial: { yesCount: number; total: number; score: number };
    artikulasi?: { yesCount: number; total: number; score: number };
  };
  overallStatus: 'Sesuai Usia' | 'Perlu Dipantau' | 'Red Flag';
}

export interface AIChat {
  id: string;
  childId: string;
  userId: string;
  messages: { sender: 'user' | 'assistant'; content: string; timestamp: string }[];
  redFlagDetected: boolean;
}

export interface TrackerData {
  screeningTrend: {
    date: string;
    ageInMonths: number;
    overallStatus: string;
    scores: {
      reseptif: number;
      ekspresif: number;
      sosial: number;
      artikulasi: number | null;
    };
  }[];
  activitySummary: {
    totalLogged: number;
    completed: number;
    completionRate: number;
  };
  milestoneSummary: {
    tercapai: number;
    proses: number;
    belum: number;
  };
}

// Helper to check if server is available
async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${path}`;
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers || {})
      }
    });
    if (!res.ok) {
      const errorMsg = await res.text();
      throw new Error(errorMsg || `HTTP error ${res.status}`);
    }
    return await res.json() as T;
  } catch (err) {
    console.warn(`Backend request failed for ${path}, falling back to localStorage:`, err);
    throw err; // Caller handles fallback
  }
}

// Fallback Local Storage implementations
const localDB = {
  get(key: string) {
    const item = localStorage.getItem(`tumbuhkata_${key}`);
    return item ? JSON.parse(item) : null;
  },
  set(key: string, val: any) {
    localStorage.setItem(`tumbuhkata_${key}`, JSON.stringify(val));
  }
};

// Seed fallback data if not existing in localStorage
if (!localDB.get('users')) {
  localDB.set('users', [{
    id: 'local_user_1',
    name: 'Ibu Budi (Offline)',
    email: 'budi.parent@gmail.com',
    role: 'primary',
    activePackage: 'trial',
    createdAt: new Date().toISOString()
  }]);
}
if (!localDB.get('children')) {
  localDB.set('children', [{
    id: 'local_child_1',
    userId: 'local_user_1',
    name: 'Budi',
    birthDate: new Date(Date.now() - 18 * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 18m
    gender: 'L',
    homeLanguage: 'Bahasa Indonesia'
  }]);
}
if (!localDB.get('screeningSessions')) localDB.set('screeningSessions', []);
if (!localDB.get('childMilestones')) localDB.set('childMilestones', []);
if (!localDB.get('activityLogs')) localDB.set('activityLogs', []);
if (!localDB.get('aiChats')) localDB.set('aiChats', []);

export const calculateAgeInMonthsLocal = (birthDate: string): number => {
  const today = new Date();
  const birth = new Date(birthDate);
  let months = (today.getFullYear() - birth.getFullYear()) * 12 + (today.getMonth() - birth.getMonth());
  if (today.getDate() < birth.getDate()) months--;
  return Math.max(0, months);
};

export const apiService = {
  // --- USERS ---
  async getUser(id: string): Promise<User> {
    try {
      return await request<User>(`/users/${id}`);
    } catch {
      const users: User[] = localDB.get('users') || [];
      const user = users.find(u => u.id === id);
      if (!user) throw new Error('User not found');
      return user;
    }
  },

  async createUser(name: string, email: string): Promise<User> {
    try {
      return await request<User>('/users', {
        method: 'POST',
        body: JSON.stringify({ name, email })
      });
    } catch {
      const users: User[] = localDB.get('users') || [];
      const newUser: User = {
        id: 'usr_local_' + Math.random().toString(36).substring(2, 9),
        name,
        email,
        role: 'primary',
        activePackage: 'trial',
        createdAt: new Date().toISOString()
      };
      users.push(newUser);
      localDB.set('users', users);
      return newUser;
    }
  },

  async updatePackage(userId: string, activePackage: 'trial' | 'starter' | 'premium'): Promise<User> {
    try {
      return await request<User>('/users/package', {
        method: 'POST',
        body: JSON.stringify({ userId, activePackage })
      });
    } catch {
      const users: User[] = localDB.get('users') || [];
      const idx = users.findIndex(u => u.id === userId);
      if (idx === -1) throw new Error('User not found');
      users[idx].activePackage = activePackage;
      localDB.set('users', users);
      return users[idx];
    }
  },

  // --- CHILDREN ---
  async getChildren(userId: string): Promise<Child[]> {
    try {
      return await request<Child[]>(`/children?userId=${userId}`);
    } catch {
      const children: Child[] = localDB.get('children') || [];
      return children
        .filter(c => c.userId === userId)
        .map(c => ({ ...c, ageInMonths: calculateAgeInMonthsLocal(c.birthDate) }));
    }
  },

  async createChild(userId: string, name: string, birthDate: string, gender?: 'L' | 'P', homeLanguage: string = 'Bahasa Indonesia'): Promise<Child> {
    try {
      return await request<Child>('/children', {
        method: 'POST',
        body: JSON.stringify({ userId, name, birthDate, gender, homeLanguage })
      });
    } catch {
      const children: Child[] = localDB.get('children') || [];
      const newChild: Child = {
        id: 'chd_local_' + Math.random().toString(36).substring(2, 9),
        userId,
        name,
        birthDate,
        gender,
        homeLanguage
      };
      children.push(newChild);
      localDB.set('children', children);
      return { ...newChild, ageInMonths: calculateAgeInMonthsLocal(birthDate) };
    }
  },

  // --- SCREENING ---
  async getScreeningQuestions(childId: string): Promise<{ childName: string; ageInMonths: number; matchedAgeGroup: number; questions: Question[] }> {
    try {
      return await request<{ childName: string; ageInMonths: number; matchedAgeGroup: number; questions: Question[] }>(`/screening/questions?childId=${childId}`);
    } catch {
      const children: Child[] = localDB.get('children') || [];
      const child = children.find(c => c.id === childId);
      if (!child) throw new Error('Child not found');
      const age = calculateAgeInMonthsLocal(child.birthDate);
      
      const screeningAgeGroups = [6, 12, 18, 24, 36, 48, 60, 72, 84];
      let matchedAgeGroup = 6;
      for (const g of screeningAgeGroups) {
        if (age >= g) matchedAgeGroup = g;
        else break;
      }

      // We import from a JSON representation of server/content.ts that we emulate or import directly.
      // Since server/content.ts is typescript, in frontend we can load questions dynamically.
      // To bypass import issues, we can embed screening questions or fetch them.
      // We can actually just fetch them, but for offline fallback, let's mock or use content import.
      // We'll import content here. In Vite, importing from server/content is allowed and works!
      const { SCREENING_QUESTIONS } = await import('../../server/content');
      const questions = SCREENING_QUESTIONS.filter(q => q.ageGroup === matchedAgeGroup);

      return {
        childName: child.name,
        ageInMonths: age,
        matchedAgeGroup,
        questions
      };
    }
  },

  async submitScreening(childId: string, answers: { [key: string]: 'ya' | 'belum' | 'kadang' }): Promise<ScreeningSession> {
    try {
      return await request<ScreeningSession>('/screening/submit', {
        method: 'POST',
        body: JSON.stringify({ childId, answers })
      });
    } catch {
      const children: Child[] = localDB.get('children') || [];
      const child = children.find(c => c.id === childId);
      if (!child) throw new Error('Child not found');
      const age = calculateAgeInMonthsLocal(child.birthDate);

      const { SCREENING_QUESTIONS } = await import('../../server/content');
      const screeningAgeGroups = [6, 12, 18, 24, 36, 48, 60, 72, 84];
      let matchedAgeGroup = 6;
      for (const g of screeningAgeGroups) {
        if (age >= g) matchedAgeGroup = g;
        else break;
      }
      const questions = SCREENING_QUESTIONS.filter(q => q.ageGroup === matchedAgeGroup);

      const scores: ScreeningSession['scores'] = {
        reseptif: { yesCount: 0, total: 0, score: 0 },
        ekspresif: { yesCount: 0, total: 0, score: 0 },
        sosial: { yesCount: 0, total: 0, score: 0 }
      };
      let hasArticulation = false;
      let articulationScore = { yesCount: 0, total: 0, score: 0 };

      for (const q of questions) {
        const ans = answers[q.id] || 'belum';
        const val = ans === 'ya' ? 1 : (ans === 'kadang' ? 0.5 : 0);
        if (q.domain === 'artikulasi') {
          hasArticulation = true;
          articulationScore.total++;
          articulationScore.yesCount += val;
        } else {
          scores[q.domain].total++;
          scores[q.domain].yesCount += val;
        }
      }

      for (const d of ['reseptif', 'ekspresif', 'sosial'] as const) {
        scores[d].score = scores[d].total > 0 ? (scores[d].yesCount / scores[d].total) * 100 : 100;
      }
      if (hasArticulation) {
        articulationScore.score = (articulationScore.yesCount / articulationScore.total) * 100;
        scores.artikulasi = articulationScore;
      }

      let triggeredRedFlag = false;
      if (answers['q_12_sos_1'] === 'belum' && matchedAgeGroup === 12) triggeredRedFlag = true;
      if (answers['q_18_sos_1'] === 'belum' && matchedAgeGroup === 18) triggeredRedFlag = true;
      if (answers['q_24_exp_1'] === 'belum' && matchedAgeGroup === 24) triggeredRedFlag = true;

      const minScore = Math.min(
        scores.reseptif.score,
        scores.ekspresif.score,
        scores.sosial.score,
        scores.artikulasi ? scores.artikulasi.score : 100
      );

      let overallStatus: ScreeningSession['overallStatus'] = 'Sesuai Usia';
      if (minScore < 35 || triggeredRedFlag) {
        overallStatus = 'Red Flag';
      } else if (minScore < 75) {
        overallStatus = 'Perlu Dipantau';
      }

      const session: ScreeningSession = {
        id: 'scr_local_' + Math.random().toString(36).substring(2, 9),
        childId,
        date: new Date().toISOString(),
        ageInMonths: age,
        answers,
        scores,
        overallStatus
      };

      const sessions: ScreeningSession[] = localDB.get('screeningSessions') || [];
      sessions.push(session);
      localDB.set('screeningSessions', sessions);

      // Seed milestones statuses in local storage
      const childMilestones = localDB.get('childMilestones') || [];
      for (const q of questions) {
        const ans = answers[q.id] || 'belum';
        const status = ans === 'ya' ? 'tercapai' : (ans === 'kadang' ? 'proses' : 'belum');
        const matchIdx = childMilestones.findIndex((m: any) => m.childId === childId && m.milestoneId === `m_${matchedAgeGroup}_${q.domain}`);
        if (matchIdx > -1) {
          childMilestones[matchIdx].status = status;
          childMilestones[matchIdx].updatedAt = new Date().toISOString();
        } else {
          childMilestones.push({
            childId,
            milestoneId: `m_${matchedAgeGroup}_${q.domain === 'artikulasi' ? '4' : q.domain === 'reseptif' ? '1' : q.domain === 'ekspresif' ? '2' : '3'}`,
            status,
            updatedAt: new Date().toISOString()
          });
        }
      }
      localDB.set('childMilestones', childMilestones);

      return session;
    }
  },

  async getScreeningHistory(childId: string): Promise<ScreeningSession[]> {
    try {
      return await request<ScreeningSession[]>(`/screening/history?childId=${childId}`);
    } catch {
      const sessions: ScreeningSession[] = localDB.get('screeningSessions') || [];
      return sessions.filter(s => s.childId === childId).sort((a,b) => b.date.localeCompare(a.date));
    }
  },

  // --- MILESTONES ---
  async getMilestones(childId: string): Promise<{ childName: string; ageInMonths: number; milestones: (Milestone & { status: string; updatedAt: string | null })[] }> {
    try {
      return await request<{ childName: string; ageInMonths: number; milestones: (Milestone & { status: string; updatedAt: string | null })[] }>(`/milestones?childId=${childId}`);
    } catch {
      const children: Child[] = localDB.get('children') || [];
      const child = children.find(c => c.id === childId);
      if (!child) throw new Error('Child not found');
      const age = calculateAgeInMonthsLocal(child.birthDate);

      const { MILESTONES } = await import('../../server/content');
      const childMilestones = localDB.get('childMilestones') || [];

      const list = MILESTONES.map(m => {
        const recorded = childMilestones.find((cm: any) => cm.childId === childId && cm.milestoneId === m.id);
        return {
          ...m,
          status: recorded ? recorded.status : (m.ageGroup <= age ? 'proses' : 'belum'),
          updatedAt: recorded ? recorded.updatedAt : null
        };
      });

      return {
        childName: child.name,
        ageInMonths: age,
        milestones: list
      };
    }
  },

  async updateMilestone(childId: string, milestoneId: string, status: 'tercapai' | 'belum' | 'proses'): Promise<any> {
    try {
      return await request<any>('/milestones/update', {
        method: 'POST',
        body: JSON.stringify({ childId, milestoneId, status })
      });
    } catch {
      const childMilestones = localDB.get('childMilestones') || [];
      const idx = childMilestones.findIndex((m: any) => m.childId === childId && m.milestoneId === milestoneId);
      const updated = { childId, milestoneId, status, updatedAt: new Date().toISOString() };
      if (idx > -1) {
        childMilestones[idx] = updated;
      } else {
        childMilestones.push(updated);
      }
      localDB.set('childMilestones', childMilestones);
      return updated;
    }
  },

  // --- STIMULATION ---
  async getDailyActivity(childId: string): Promise<{ activity: StimulationActivity; log?: any }> {
    try {
      return await request<{ activity: StimulationActivity; log?: any }>(`/stimulation/daily?childId=${childId}`);
    } catch {
      const children: Child[] = localDB.get('children') || [];
      const child = children.find(c => c.id === childId);
      if (!child) throw new Error('Child not found');
      const age = calculateAgeInMonthsLocal(child.birthDate);

      const { STIMULATION_ACTIVITIES } = await import('../../server/content');
      const matching = STIMULATION_ACTIVITIES.filter(act => age >= act.ageMin && age <= act.ageMax);
      if (matching.length === 0) throw new Error('No activity found');

      const logs = localDB.get('activityLogs') || [];
      const completedIds = logs.filter((l: any) => l.childId === childId && l.status === 'selesai').map((l: any) => l.activityId);

      let available = matching.filter(a => !completedIds.includes(a.id));
      if (available.length === 0) available = matching;

      const dayIdx = Math.floor(Date.now() / (24 * 60 * 60 * 1000));
      const activity = available[dayIdx % available.length];

      const todayStr = new Date().toISOString().split('T')[0];
      const log = logs.find((l: any) => l.childId === childId && l.activityId === activity.id && l.date.startsWith(todayStr));

      return { activity, log };
    }
  },

  async logActivity(childId: string, activityId: string, status: 'selesai' | 'lewati' | 'ulangi', userId: string): Promise<any> {
    try {
      return await request<any>('/stimulation/log', {
        method: 'POST',
        body: JSON.stringify({ childId, activityId, status, userId })
      });
    } catch {
      const logs = localDB.get('activityLogs') || [];
      const todayStr = new Date().toISOString().split('T')[0];
      const idx = logs.findIndex((l: any) => l.childId === childId && l.activityId === activityId && l.date.startsWith(todayStr));

      const log = {
        id: 'log_local_' + Math.random().toString(36).substring(2, 9),
        childId,
        activityId,
        date: new Date().toISOString(),
        status,
        markedBy: userId
      };

      if (idx > -1) {
        logs[idx] = { ...logs[idx], status, markedBy: userId };
      } else {
        logs.push(log);
      }
      localDB.set('activityLogs', logs);
      return log;
    }
  },

  // --- REFERRALS ---
  async getReferrals(): Promise<ReferralResource[]> {
    try {
      return await request<ReferralResource[]>('/referrals');
    } catch {
      const { REFERRAL_RESOURCES } = await import('../../server/content');
      return REFERRAL_RESOURCES;
    }
  },

  // --- TRACKER DATA ---
  async getTrackerData(childId: string): Promise<TrackerData> {
    try {
      return await request<TrackerData>(`/tracker?childId=${childId}`);
    } catch {
      const sessions = await this.getScreeningHistory(childId);
      const logs = localDB.get('activityLogs') || [];
      const childLogs = logs.filter((l: any) => l.childId === childId);
      const childMilestones = localDB.get('childMilestones') || [];
      const childM = childMilestones.filter((m: any) => m.childId === childId);

      const screeningTrend = sessions.map(s => ({
        date: s.date.split('T')[0],
        ageInMonths: s.ageInMonths,
        overallStatus: s.overallStatus,
        scores: {
          reseptif: s.scores.reseptif.score,
          ekspresif: s.scores.ekspresif.score,
          sosial: s.scores.sosial.score,
          artikulasi: s.scores.artikulasi ? s.scores.artikulasi.score : null
        }
      })).reverse();

      const totalLogged = childLogs.length;
      const completed = childLogs.filter((l: any) => l.status === 'selesai').length;
      const completionRate = totalLogged > 0 ? (completed / totalLogged) * 100 : 0;

      const milestoneSummary = {
        tercapai: childM.filter((m: any) => m.status === 'tercapai').length,
        proses: childM.filter((m: any) => m.status === 'proses').length,
        belum: childM.filter((m: any) => m.status === 'belum').length
      };

      return {
        screeningTrend,
        activitySummary: {
          totalLogged,
          completed,
          completionRate: Math.round(completionRate)
        },
        milestoneSummary
      };
    }
  },

  // --- AI CHAT ---
  async getAIChat(childId: string, userId: string): Promise<AIChat> {
    try {
      return await request<AIChat>(`/ai/chat?childId=${childId}&userId=${userId}`);
    } catch {
      const chats: AIChat[] = localDB.get('aiChats') || [];
      let chat = chats.find(c => c.childId === childId && c.userId === userId);
      if (!chat) {
        chat = {
          id: 'chat_local_' + Math.random().toString(36).substring(2, 9),
          childId,
          userId,
          messages: [],
          redFlagDetected: false
        };
        chats.push(chat);
        localDB.set('aiChats', chats);
      }
      return chat;
    }
  },

  async sendAIMessage(childId: string, userId: string, message: string): Promise<AIChat> {
    try {
      return await request<AIChat>('/ai/chat', {
        method: 'POST',
        body: JSON.stringify({ childId, userId, message })
      });
    } catch {
      const chats: AIChat[] = localDB.get('aiChats') || [];
      let chatIndex = chats.findIndex(c => c.childId === childId && c.userId === userId);
      if (chatIndex === -1) {
        const newChat: AIChat = {
          id: 'chat_local_' + Math.random().toString(36).substring(2, 9),
          childId,
          userId,
          messages: [],
          redFlagDetected: false
        };
        chats.push(newChat);
        chatIndex = chats.length - 1;
      }

      const chat = chats[chatIndex];
      // Push user message
      chat.messages.push({
        sender: 'user',
        content: message,
        timestamp: new Date().toISOString()
      });

      // Simple local mock responder logic (same as openrouter.ts fallback chatbot)
      const lastUserMessage = message.toLowerCase();
      let reply = '';
      let redFlag = false;

      const mentionsRedFlag = lastUserMessage.includes('regresi') || lastUserMessage.includes('mundur') || lastUserMessage.includes('kontak mata') || lastUserMessage.includes('menunjuk') || lastUserMessage.includes('diam saja') || lastUserMessage.includes('tidak bersuara');
      const isAskingTips = lastUserMessage.includes('tips') || lastUserMessage.includes('stimulasi') || lastUserMessage.includes('cara') || lastUserMessage.includes('bagaimana');

      if (mentionsRedFlag) {
        redFlag = true;
        reply = `Halo, kami memahami kekhawatiran Anda. Kurangnya kontak mata, tidak menunjuk benda pada usia lanjut, atau hilangnya kemampuan bicara yang sebelumnya sudah dimiliki (regresi) merupakan indikator penting (*Red Flag*) yang memerlukan perhatian medis segera. Kami menyarankan Anda menjadwalkan konsultasi dengan Dokter Spesialis Anak Konsultan Tumbuh Kembang (Sp.A(K)) atau Terapis Wicara terdekat.`;
      } else if (isAskingTips) {
        reply = `Untuk anak Anda, Anda dapat melakukan stimulasi harian berikut:\n1. Ajak anak bercakap-cakap langsung sambil menatap matanya secara sejajar.\n2. Bacakan buku cerita bergambar besar dan ajak dia menyebutkan gambarnya.\n3. Batasi atau hilangkan screen time dari gadget sama sekali.\nCobalah lakukan secara rutin 5-10 menit sehari ya!`;
      } else {
        reply = `Halo! Saya adalah Asisten TumbuhKata. Saya siap membantu Anda memberikan tips stimulasi bicara anak. Silakan tanyakan hal seperti: "Bagaimana melatih kontak mata anak?" atau "Tips stimulasi untuk anak usia 18 bulan".`;
      }

      chat.messages.push({
        sender: 'assistant',
        content: reply,
        timestamp: new Date().toISOString()
      });
      if (redFlag) {
        chat.redFlagDetected = true;
      }

      chats[chatIndex] = chat;
      localDB.set('aiChats', chats);
      return chat;
    }
  }
};
