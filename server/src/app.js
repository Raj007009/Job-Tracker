import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import { User, Job } from './models.js';

export const app = express();
app.use(cors(), express.json());

const fail = (status, message) => Object.assign(new Error(message), { status });
// Express 4 does not catch rejected promises, so forward them to the error handler
const wrap = (fn) => (req, res, next) => fn(req, res).catch(next);
const sign = (user) => ({ token: jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' }) });

function credentials({ email, password } = {}) {
  if (typeof email !== 'string' || !email.includes('@')) throw fail(400, 'Enter a valid email');
  if (typeof password !== 'string' || password.length < 8) throw fail(400, 'Password needs 8+ characters');
  return { email: email.trim().toLowerCase(), password };
}

app.post('/api/register', wrap(async (req, res) => {
  const { email, password } = credentials(req.body);
  if (await User.exists({ email })) throw fail(409, 'That email is already registered');
  const user = await User.create({ email, passwordHash: await bcrypt.hash(password, 10) });
  res.status(201).json(sign(user));
}));

app.post('/api/login', wrap(async (req, res) => {
  const { email, password } = credentials(req.body);
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) throw fail(401, 'Wrong email or password');
  res.json(sign(user));
}));

function auth(req, res, next) {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
    next();
  } catch {
    next(fail(401, 'Please log in again'));
  }
}

// Only these fields can be set by the client (never `owner`)
const pick = ({ company, role, status, appliedOn } = {}) =>
  Object.fromEntries(Object.entries({ company, role, status, appliedOn })
    .filter(([, v]) => v !== undefined && v !== ''));

const validApplicationId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) return next(fail(400, 'Invalid application ID'));
  next();
};

app.get('/api/jobs', auth, wrap(async (req, res) => {
  res.json(await Job.find({ owner: req.userId }).sort('-createdAt'));
}));

app.post('/api/jobs', auth, wrap(async (req, res) => {
  res.status(201).json(await Job.create({ ...pick(req.body), owner: req.userId }));
}));

app.patch('/api/jobs/:id', auth, validApplicationId, wrap(async (req, res) => {
  const job = await Job.findOneAndUpdate(
    { _id: req.params.id, owner: req.userId }, pick(req.body), { new: true, runValidators: true });
  if (!job) throw fail(404, 'Application not found');
  res.json(job);
}));

app.delete('/api/jobs/:id', auth, validApplicationId, wrap(async (req, res) => {
  const job = await Job.findOneAndDelete({ _id: req.params.id, owner: req.userId });
  if (!job) throw fail(404, 'Application not found');
  res.status(204).end();
}));

app.use((req, res) => res.status(404).json({ error: 'Not found' }));

app.use((err, req, res, next) => {
  const status = err.status || (err.code === 11000 ? 409 : ['ValidationError', 'CastError'].includes(err.name) ? 400 : 500);
  if (status === 500) console.error(err);
  res.status(status).json({
    error: status === 500 ? 'Something went wrong' : err.code === 11000 ? 'That email is already registered' : err.message,
  });
});
