import express from 'express';
import dotenv from 'dotenv';
import { dbService } from './db';
import { askOpenRouter } from './openrouter';
import { SCREENING_QUESTIONS, MILESTONES, REFERRAL_RESOURCES } from './content';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Middleware for JSON parsing
app.use(express.json());

// Custom manual CORS middleware (no package required)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// --- API ENDPOINTS ---

// Check server status
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// 1. --- USER ENDPOINTS ---
app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await dbService.getUser(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/users', async (req, res) => {
  try {
    const { name, email, role } = req.body;
    if (!name || !email) return res.status(400).json({ error: 'Name and email are required' });
    const user = await dbService.createUser({ name, email, role: role || 'primary', activePackage: 'trial' });
    res.status(201).json(user);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/users/package', async (req, res) => {
  try {
    const { userId, activePackage } = req.body;
    if (!userId || !activePackage) return res.status(400).json({ error: 'userId and activePackage are required' });
    const user = await dbService.updateUserPackage(userId, activePackage);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 2. --- CHILD ENDPOINTS ---
app.get('/api/children', async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId) return res.status(400).json({ error: 'userId is required' });
    const children = await dbService.getChildrenByUserId(userId as string);
    res.json(children);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/children/:id', async (req, res) => {
  try {
    const child = await dbService.getChild(req.params.id);
    if (!child) return res.status(404).json({ error: 'Child not found' });
    const ageInMonths = dbService.calculateAgeInMonths(child.birthDate);
    res.json({ ...child, ageInMonths });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/children', async (req, res) => {
  try {
    const { userId, name, birthDate, gender, homeLanguage } = req.body;
    if (!userId || !name || !birthDate) return res.status(400).json({ error: 'userId, name, and birthDate are required' });
    const child = await dbService.createChild({ userId, name, birthDate, gender, homeLanguage: homeLanguage || 'Bahasa Indonesia' });
    res.status(201).json(child);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 3. --- SCREENING ENDPOINTS ---
app.get('/api/screening/questions', async (req, res) => {
  try {
    const { childId } = req.query;
    if (!childId) return res.status(400).json({ error: 'childId is required' });
    
    const child = await dbService.getChild(childId as string);
    if (!child) return res.status(404).json({ error: 'Child not found' });
    
    const ageInMonths = dbService.calculateAgeInMonths(child.birthDate);
    
    // Group criteria: 6, 12, 18, 24, 36, 48, 60, 72, 84 months
    const screeningAgeGroups = [6, 12, 18, 24, 36, 48, 60, 72, 84];
    let matchedAgeGroup = 6;
    for (const g of screeningAgeGroups) {
      if (ageInMonths >= g) {
        matchedAgeGroup = g;
      } else {
        break;
      }
    }
    
    const questions = SCREENING_QUESTIONS.filter(q => q.ageGroup === matchedAgeGroup);
    res.json({
      childName: child.name,
      ageInMonths,
      matchedAgeGroup,
      questions
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/screening/submit', async (req, res) => {
  try {
    const { childId, answers } = req.body;
    if (!childId || !answers) return res.status(400).json({ error: 'childId and answers are required' });
    const session = await dbService.createScreeningSession(childId, answers);
    res.status(201).json(session);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/screening/history', async (req, res) => {
  try {
    const { childId } = req.query;
    if (!childId) return res.status(400).json({ error: 'childId is required' });
    const sessions = await dbService.getScreeningSessionsByChildId(childId as string);
    res.json(sessions);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 4. --- MILESTONE ENDPOINTS ---
app.get('/api/milestones', async (req, res) => {
  try {
    const { childId } = req.query;
    if (!childId) return res.status(400).json({ error: 'childId is required' });

    const child = await dbService.getChild(childId as string);
    if (!child) return res.status(404).json({ error: 'Child not found' });
    
    const ageInMonths = dbService.calculateAgeInMonths(child.birthDate);
    const childMilestones = await dbService.getChildMilestones(childId as string);

    // Filter milestones up to child's age
    const list = MILESTONES.map(m => {
      const recorded = childMilestones.find(cm => cm.milestoneId === m.id);
      return {
        ...m,
        // Default to 'belum' if not recorded, or 'proses' if seeded
        status: recorded ? recorded.status : (m.ageGroup <= ageInMonths ? 'proses' : 'belum'),
        updatedAt: recorded ? recorded.updatedAt : null
      };
    });

    res.json({
      childName: child.name,
      ageInMonths,
      milestones: list
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/milestones/update', async (req, res) => {
  try {
    const { childId, milestoneId, status } = req.body;
    if (!childId || !milestoneId || !status) {
      return res.status(400).json({ error: 'childId, milestoneId, and status are required' });
    }
    const updated = await dbService.updateChildMilestoneStatus(childId, milestoneId, status);
    if (!updated) return res.status(404).json({ error: 'Milestone or child record not found' });
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 5. --- STIMULATION ENDPOINTS ---
app.get('/api/stimulation/daily', async (req, res) => {
  try {
    const { childId } = req.query;
    if (!childId) return res.status(400).json({ error: 'childId is required' });
    const result = await dbService.getDailyActivity(childId as string);
    if (!result) return res.status(404).json({ error: 'No stimulation activity found for this age range' });
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/stimulation/log', async (req, res) => {
  try {
    const { childId, activityId, status, userId } = req.body;
    if (!childId || !activityId || !status || !userId) {
      return res.status(400).json({ error: 'childId, activityId, status, and userId are required' });
    }
    const log = await dbService.logActivityStatus(childId, activityId, status, userId);
    res.json(log);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 6. --- REFERRAL ENDPOINTS ---
app.get('/api/referrals', (req, res) => {
  res.json(REFERRAL_RESOURCES);
});

// 7. --- PROGRESS TRACKING ENDPOINTS ---
app.get('/api/tracker', async (req, res) => {
  try {
    const { childId } = req.query;
    if (!childId) return res.status(400).json({ error: 'childId is required' });

    const screeningSessions = await dbService.getScreeningSessionsByChildId(childId as string);
    const activityLogs = await dbService.getActivityLogsByChildId(childId as string);
    const milestones = await dbService.getChildMilestones(childId as string);

    // Formulate clean metrics
    // A. Trend screening (dates and scores)
    const screeningTrend = screeningSessions.map(s => ({
      date: s.date.split('T')[0],
      ageInMonths: s.ageInMonths,
      overallStatus: s.overallStatus,
      scores: {
        reseptif: s.scores.reseptif.score,
        ekspresif: s.scores.ekspresif.score,
        sosial: s.scores.sosial.score,
        artikulasi: s.scores.artikulasi ? s.scores.artikulasi.score : null
      }
    })).reverse(); // chronological order

    // B. Activity Completion Rate
    const totalActivitiesLogged = activityLogs.length;
    const completedActivities = activityLogs.filter(l => l.status === 'selesai').length;
    const completionRate = totalActivitiesLogged > 0 ? (completedActivities / totalActivitiesLogged) * 100 : 0;

    // C. Milestone statuses
    const milestoneSummary = {
      tercapai: milestones.filter(m => m.status === 'tercapai').length,
      proses: milestones.filter(m => m.status === 'proses').length,
      belum: milestones.filter(m => m.status === 'belum').length
    };

    res.json({
      screeningTrend,
      activitySummary: {
        totalLogged: totalActivitiesLogged,
        completed: completedActivities,
        completionRate: Math.round(completionRate)
      },
      milestoneSummary
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// 8. --- AI CHAT ENDPOINTS ---
app.get('/api/ai/chat', async (req, res) => {
  try {
    const { childId, userId } = req.query;
    if (!childId || !userId) return res.status(400).json({ error: 'childId and userId are required' });
    const chat = await dbService.getAIChat(childId as string, userId as string);
    res.json(chat);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/ai/chat', async (req, res) => {
  try {
    const { childId, userId, message } = req.body;
    if (!childId || !userId || !message) {
      return res.status(400).json({ error: 'childId, userId, and message are required' });
    }

    const child = await dbService.getChild(childId);
    if (!child) return res.status(404).json({ error: 'Child not found' });

    // Retrieve active screening sessions to add context to prompt
    const screeningSessions = await dbService.getScreeningSessionsByChildId(childId);
    const lastSession = screeningSessions[0]; // sorted latest first

    let overallStatus = 'Belum pernah screening';
    let screeningSummary = '';

    if (lastSession) {
      overallStatus = lastSession.overallStatus;
      screeningSummary = `Hasil screening terakhir (${lastSession.date.split('T')[0]}):
- Skor Reseptif: ${lastSession.scores.reseptif.score}%
- Skor Ekspresif: ${lastSession.scores.ekspresif.score}%
- Skor Sosial-Pragmatik: ${lastSession.scores.sosial.score}%
${lastSession.scores.artikulasi ? `- Skor Artikulasi: ${lastSession.scores.artikulasi.score}%` : ''}
Status keseluruhan: ${overallStatus}`;
    }

    const ageInMonths = dbService.calculateAgeInMonths(child.birthDate);

    // Fetch existing chat session
    const chat = await dbService.getAIChat(childId, userId);
    
    // Add user message
    const userMsg = {
      sender: 'user' as const,
      content: message,
      timestamp: new Date().toISOString()
    };
    await dbService.addAIChatMessage(chat.id, userMsg);

    // Get all messages including the new one to send as context
    const updatedChat = await dbService.getAIChat(childId, userId);

    // Send query to AI
    const aiResult = await askOpenRouter(updatedChat.messages, {
      childName: child.name,
      ageInMonths,
      overallStatus,
      screeningSummary
    });

    // Save AI message response
    const assistantMsg = {
      sender: 'assistant' as const,
      content: aiResult.text,
      timestamp: new Date().toISOString()
    };
    
    const finalChat = await dbService.addAIChatMessage(chat.id, assistantMsg, aiResult.redFlagDetected);

    res.json(finalChat);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Start Express App
app.listen(PORT, '0.0.0.0', () => {
  console.log(`[Server] TumbuhKata Backend running on http://0.0.0.0:${PORT}`);
});
