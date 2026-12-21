import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.js';
import applicationRoutes from './routes/applications.js';
import dashboardRoutes from './routes/dashboard.js';
import { requireAuth } from './middleware/auth.js';

const app = express();
const PORT = process.env.PORT || 5050;

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is missing. Add it to server/.env.');
  process.exit(1);
}

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '20kb' }));

app.get('/api/health', (req, res) => res.json({ message: 'ApplyWise API is running.' }));
app.use('/api/auth', authRoutes);
app.use('/api/applications', requireAuth, applicationRoutes);
app.use('/api/dashboard', requireAuth, dashboardRoutes);

app.use((req, res) => res.status(404).json({ error: 'API route not found.' }));
app.use((error, req, res, _next) => {
  console.error('Unhandled server error:', error.message);
  res.status(500).json({ error: 'Something went wrong on the server.' });
});

try {
  await connectDB();
  app.listen(PORT, () => console.log(`ApplyWise API running at http://localhost:${PORT}`));
} catch (error) {
  console.error('Failed to start server:', error.message);
  process.exit(1);
}
