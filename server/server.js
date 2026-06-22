import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';

import connectDB from './config/db.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

// Route modules — one per church module
import authRoutes from './routes/authRoutes.js';
import memberRoutes from './routes/memberRoutes.js';
import familyRoutes from './routes/familyRoutes.js';
import groupRoutes from './routes/groupRoutes.js';
import eventRoutes from './routes/eventRoutes.js';
import attendanceRoutes from './routes/attendanceRoutes.js';
import donationRoutes from './routes/donationRoutes.js';
import sermonRoutes from './routes/sermonRoutes.js';
import prayerRoutes from './routes/prayerRoutes.js';
import announcementRoutes from './routes/announcementRoutes.js';
import volunteerRoutes from './routes/volunteerRoutes.js';
import childCheckinRoutes from './routes/childCheckinRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';

// Load environment variables from .env
dotenv.config();

// Connect to the database
connectDB();

const app = express();

// ----- Global middleware -----
app.use(cors({ origin: process.env.CLIENT_URL || '*', credentials: true }));
app.use(express.json());                 // Parse JSON request bodies
app.use(express.urlencoded({ extended: true }));
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));                // HTTP request logger
}

// ----- Health check -----
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Church Management API is running' });
});

// ----- Feature routes -----
app.use('/api/auth', authRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/families', familyRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/sermons', sermonRoutes);
app.use('/api/prayers', prayerRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/volunteers', volunteerRoutes);
app.use('/api/child-checkin', childCheckinRoutes);
app.use('/api/dashboard', dashboardRoutes);

// ----- Error handling (must be last) -----
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`)
);
