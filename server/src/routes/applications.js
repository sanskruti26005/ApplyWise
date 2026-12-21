import express from 'express';
import mongoose from 'mongoose';
import Application from '../models/Application.js';
import { getFollowUpInfo } from '../utils/followUp.js';

const router = express.Router();
const statuses = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];
const types = ['Full-time', 'Part-time', 'Internship', 'Contract', 'Other'];

function validatePayload(body, partial = false) {
  const errors = [];
  if (!partial || body.company !== undefined) {
    if (typeof body.company !== 'string' || !body.company.trim() || body.company.trim().length > 100) errors.push('Company is required (max 100 characters).');
  }
  if (!partial || body.role !== undefined) {
    if (typeof body.role !== 'string' || !body.role.trim() || body.role.trim().length > 100) errors.push('Role is required (max 100 characters).');
  }
  if (body.status !== undefined && !statuses.includes(body.status)) errors.push('Choose a valid application status.');
  if (body.jobType !== undefined && !types.includes(body.jobType)) errors.push('Choose a valid job type.');
  if (body.followUpDays !== undefined && (!Number.isInteger(Number(body.followUpDays)) || Number(body.followUpDays) < 1 || Number(body.followUpDays) > 90)) errors.push('Follow-up interval must be between 1 and 90 days.');
  if (body.appliedAt !== undefined && Number.isNaN(new Date(body.appliedAt).getTime())) errors.push('Application date is invalid.');
  for (const key of ['location', 'jobUrl', 'contactEmail', 'notes']) {
    if (body[key] !== undefined && typeof body[key] !== 'string') errors.push(`${key} must be text.`);
  }
  if (body.notes && body.notes.length > 5000) errors.push('Notes must be 5000 characters or fewer.');
  if (body.jobUrl && body.jobUrl.length > 500) errors.push('Job URL must be 500 characters or fewer.');
  return errors;
}
const fields = ['company', 'role', 'location', 'jobType', 'jobUrl', 'status', 'appliedAt', 'followUpDays', 'contactEmail', 'notes'];
function pickFields(body) {
  return Object.fromEntries(fields.filter((key) => body[key] !== undefined).map((key) => [key, body[key]]));
}
function validId(id) { return mongoose.Types.ObjectId.isValid(id); }

router.get('/', async (req, res) => {
  try {
    const { status, search } = req.query;
    const filter = { user: req.userId };
    if (status && statuses.includes(status)) filter.status = status;
    if (search && String(search).trim()) {
      const safe = String(search).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [{ company: { $regex: safe, $options: 'i' } }, { role: { $regex: safe, $options: 'i' } }, { location: { $regex: safe, $options: 'i' } }];
    }
    const applications = await Application.find(filter).sort({ appliedAt: -1, createdAt: -1 });
    const data = applications.map((app) => {
      const item = app.toObject();
      return { ...item, followUp: getFollowUpInfo(item) };
    });
    res.json({ applications: data });
  } catch (error) {
    console.error('List applications error:', error.message);
    res.status(500).json({ error: 'Could not load applications.' });
  }
});

router.post('/', async (req, res) => {
  try {
    const errors = validatePayload(req.body);
    if (errors.length) return res.status(400).json({ error: errors[0], details: errors });
    const application = await Application.create({ ...pickFields(req.body), user: req.userId });
    const item = application.toObject();
    res.status(201).json({ application: { ...item, followUp: getFollowUpInfo(item) } });
  } catch (error) {
    console.error('Create application error:', error.message);
    res.status(500).json({ error: 'Could not create application.' });
  }
});

router.get('/:id', async (req, res) => {
  if (!validId(req.params.id)) return res.status(404).json({ error: 'Application not found.' });
  const app = await Application.findOne({ _id: req.params.id, user: req.userId });
  if (!app) return res.status(404).json({ error: 'Application not found.' });
  const item = app.toObject();
  res.json({ application: { ...item, followUp: getFollowUpInfo(item) } });
});

router.put('/:id', async (req, res) => {
  try {
    if (!validId(req.params.id)) return res.status(404).json({ error: 'Application not found.' });
    const errors = validatePayload(req.body, true);
    if (errors.length) return res.status(400).json({ error: errors[0], details: errors });
    const app = await Application.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { $set: pickFields(req.body) },
      { returnDocument: 'after', runValidators: true }
    );
    if (!app) return res.status(404).json({ error: 'Application not found.' });
    const item = app.toObject();
    res.json({ application: { ...item, followUp: getFollowUpInfo(item) } });
  } catch (error) {
    console.error('Update application error:', error.message);
    res.status(500).json({ error: 'Could not update application.' });
  }
});

router.delete('/:id', async (req, res) => {
  if (!validId(req.params.id)) return res.status(404).json({ error: 'Application not found.' });
  const app = await Application.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!app) return res.status(404).json({ error: 'Application not found.' });
  res.json({ message: 'Application deleted successfully.' });
});

router.patch('/:id/contacted', async (req, res) => {
  if (!validId(req.params.id)) return res.status(404).json({ error: 'Application not found.' });
  const app = await Application.findOneAndUpdate(
    { _id: req.params.id, user: req.userId },
    { $set: { lastFollowUpAt: new Date() }, $inc: { followUpCount: 1 } },
    { returnDocument: 'after', runValidators: true }
  );
  if (!app) return res.status(404).json({ error: 'Application not found.' });
  const item = app.toObject();
  res.json({ application: { ...item, followUp: getFollowUpInfo(item) } });
});

export default router;
