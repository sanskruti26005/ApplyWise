
import express from 'express';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// GET /api/protected/health
router.get('/health', requireAuth, (req, res) => {
  res.status(200).json({
    message: 'Authentication successful! Protected endpoint is working.',
    userId: req.userId
  });
});

export default router;
