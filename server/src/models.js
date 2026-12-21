import mongoose from 'mongoose';
const { Schema, model } = mongoose;

export const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

export const User = model('User', new Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
}));

export const Job = model('Job', new Schema({
  owner: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  company: { type: String, required: true, trim: true, maxlength: 100 },
  role: { type: String, required: true, trim: true, maxlength: 100 },
  status: { type: String, enum: STATUSES, default: 'Applied' },
  appliedOn: { type: Date, default: Date.now },
}, { timestamps: true }));
