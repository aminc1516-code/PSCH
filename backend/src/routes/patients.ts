import { Router, Response } from 'express';
import { body, param, query, validationResult } from 'express-validator';
import { Patient } from '../models/Patient';
import { Assessment } from '../models/Assessment';
import { authenticate, AuthRequest } from '../middleware/auth';
import { preAudit, postAudit } from '../middleware/auditLogger';
import { logger } from '../utils/logger';

const router = Router();
router.use(authenticate);

// GET /api/patients - list all patients for the psychiatrist
router.get('/', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const page = parseInt((req.query.page as string) || '1');
    const limit = parseInt((req.query.limit as string) || '20');
    const search = (req.query.search as string) || '';

    const filter: Record<string, unknown> = {
      psychiatrist: req.user!.id,
      isActive: true,
    };

    if (search) {
      filter.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { patientId: { $regex: search, $options: 'i' } },
      ];
    }

    const total = await Patient.countDocuments(filter);
    const patients = await Patient.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    res.json({
      patients,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch {
    res.status(500).json({ error: 'Failed to fetch patients' });
  }
});

// POST /api/patients - create patient
router.post(
  '/',
  [
    body('firstName').trim().notEmpty(),
    body('lastName').trim().notEmpty(),
    body('dateOfBirth').isISO8601(),
    body('gender').isIn(['male', 'female', 'other']),
  ],
  async (req: AuthRequest, res: Response): Promise<void> => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }

    try {
      const patient = await Patient.create({
        ...req.body,
        psychiatrist: req.user!.id,
      });
      res.status(201).json(patient);
    } catch (err: unknown) {
      if ((err as { code?: number }).code === 11000) {
        res.status(409).json({ error: 'Patient ID already exists' });
      } else {
        res.status(500).json({ error: 'Failed to create patient' });
      }
    }
  }
);

// GET /api/patients/:id
router.get('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const patient = await Patient.findOne({
      _id: req.params.id,
      psychiatrist: req.user!.id,
    });
    if (!patient) {
      res.status(404).json({ error: 'Patient not found' });
      return;
    }
    res.json(patient);
  } catch {
    res.status(500).json({ error: 'Failed to fetch patient' });
  }
});

// PATCH /api/patients/:id
router.patch('/:id', preAudit, postAudit('Patient', 'update'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const allowed = [
      'firstName', 'lastName', 'dateOfBirth', 'gender',
      'phone', 'email', 'address', 'referralSource',
      'emergencyContact', 'notes',
      'maritalStatus', 'livingArrangement', 'medicalHistory', 'employmentIssues',
    ];
    const updates: Record<string, unknown> = {};
    allowed.forEach((k) => { if (req.body[k] !== undefined) updates[k] = req.body[k]; });

    const patient = await Patient.findOneAndUpdate(
      { _id: req.params.id, psychiatrist: req.user!.id },
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!patient) {
      res.status(404).json({ error: 'Patient not found' });
      return;
    }
    res.json(patient);
  } catch (err) {
    logger.error('Failed to update patient:', err);
    res.status(500).json({ error: 'Failed to update patient' });
  }
});

// DELETE /api/patients/:id (soft delete)
router.delete('/:id', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const patient = await Patient.findOneAndUpdate(
      { _id: req.params.id, psychiatrist: req.user!.id },
      { $set: { isActive: false } },
      { new: true }
    );
    if (!patient) {
      res.status(404).json({ error: 'Patient not found' });
      return;
    }
    res.json({ message: 'Patient deactivated' });
  } catch {
    res.status(500).json({ error: 'Failed to delete patient' });
  }
});

// GET /api/patients/:id/summary - patient summary with stats
router.get('/:id/summary', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const patient = await Patient.findOne({
      _id: req.params.id,
      psychiatrist: req.user!.id,
    });
    if (!patient) {
      res.status(404).json({ error: 'Patient not found' });
      return;
    }

    const assessments = await Assessment.find({ patient: req.params.id })
      .sort({ sessionDate: -1 })
      .lean();

    const totalSessions = assessments.length;
    const lastSession = assessments[0]?.sessionDate;
    const diagnoses = [...new Set(
      assessments
        .filter((a) => a.confirmedDiagnosis)
        .map((a) => a.confirmedDiagnosis!.code)
    )];
    const riskLevel = assessments[0]?.riskLevel || 'none';

    res.json({
      patient,
      stats: { totalSessions, lastSession, diagnoses, riskLevel },
    });
  } catch {
    res.status(500).json({ error: 'Failed to fetch patient summary' });
  }
});

export default router;
