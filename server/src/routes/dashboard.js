import express from 'express';
import Application from '../models/Application.js';
import { getFollowUpInfo } from '../utils/followUp.js';

const router = express.Router();

router.get('/summary', async (req, res) => {
  try {
    const applications = await Application.find({ user: req.userId }).lean();
    const counts = { total: applications.length, applied: 0, assessment: 0, interview: 0, offer: 0, rejected: 0 };
    for (const app of applications) {
      const key = app.status.toLowerCase();
      if (counts[key] !== undefined) counts[key] += 1;
    }
    const followUps = applications
      .map((app) => ({ ...app, followUp: getFollowUpInfo(app) }))
      .filter((app) => app.followUp.isDue)
      .sort((a, b) => new Date(a.followUp.dueAt) - new Date(b.followUp.dueAt));
    res.json({ counts, followUps });
  } catch (error) {
    console.error('Dashboard summary error:', error.message);
    res.status(500).json({ error: 'Could not load dashboard summary.' });
  }
});

export default router;
