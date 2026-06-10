import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { User } from '../models/User';
import { Patient } from '../models/Patient';
import { logger } from './logger';

dotenv.config();

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/psychcds');
  logger.info('Connected to MongoDB for seeding...');

  // Create demo psychiatrist
  const existingUser = await User.findOne({ username: 'drsmith' });
  let psychiatrist;

  if (!existingUser) {
    psychiatrist = await User.create({
      username: 'drsmith',
      email: 'dr.smith@psychcds.com',
      password: 'Admin@12345',
      firstName: 'Sarah',
      lastName: 'Smith',
      role: 'psychiatrist',
      language: 'en',
    });
    logger.info(`Created psychiatrist: drsmith / Admin@12345`);
  } else {
    psychiatrist = existingUser;
    logger.info('Psychiatrist drsmith already exists');
  }

  // Create sample patients
  const samplePatients = [
    {
      firstName: 'John', lastName: 'Doe',
      dateOfBirth: new Date('1985-03-15'),
      gender: 'male' as const, phone: '+1-555-0101',
      referralSource: 'GP Referral',
    },
    {
      firstName: 'Marie', lastName: 'Dupont',
      dateOfBirth: new Date('1992-07-22'),
      gender: 'female' as const, phone: '+33-1-555-0102',
      referralSource: 'Self-referred',
    },
    {
      firstName: 'Ahmad', lastName: 'Hassan',
      dateOfBirth: new Date('1978-11-08'),
      gender: 'male' as const, phone: '+213-555-0103',
      referralSource: 'Emergency Department',
    },
  ];

  for (const p of samplePatients) {
    const existing = await Patient.findOne({
      firstName: p.firstName,
      lastName: p.lastName,
      psychiatrist: psychiatrist._id,
    });
    if (!existing) {
      await Patient.create({ ...p, psychiatrist: psychiatrist._id });
      logger.info(`Created patient: ${p.firstName} ${p.lastName}`);
    }
  }

  logger.info('Seed completed successfully');
  await mongoose.disconnect();
}

seed().catch((err) => {
  logger.error('Seed failed', err);
  process.exit(1);
});
