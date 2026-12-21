import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  company: { type: String, required: true, trim: true, maxlength: 100 },
  role: { type: String, required: true, trim: true, maxlength: 100 },
  location: { type: String, trim: true, maxlength: 100, default: '' },
  jobType: { type: String, enum: ['Full-time', 'Part-time', 'Internship', 'Contract', 'Other'], default: 'Internship' },
  jobUrl: { type: String, trim: true, maxlength: 500, default: '' },
  status: { type: String, enum: ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'], default: 'Applied' },
  appliedAt: { type: Date, required: true, default: Date.now },
  followUpDays: { type: Number, min: 1, max: 90, default: 7 },
  lastFollowUpAt: { type: Date, default: null },
  followUpCount: { type: Number, min: 0, default: 0 },
  contactEmail: { type: String, trim: true, maxlength: 254, default: '' },
  notes: { type: String, maxlength: 5000, default: '' }
}, { timestamps: true });

export default mongoose.model('Application', applicationSchema);
