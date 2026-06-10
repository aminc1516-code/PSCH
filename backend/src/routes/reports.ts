import { Router, Response } from 'express';
import { authenticate, AuthRequest } from '../middleware/auth';
import { Assessment } from '../models/Assessment';
import { Patient } from '../models/Patient';
import { User } from '../models/User';
import { generatePDFReport } from '../services/reportService';

const router = Router();
router.use(authenticate);

// GET /api/reports/assessment/:id/pdf - generate PDF for an assessment
router.get('/assessment/:id/pdf', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const assessment = await Assessment.findOne({
      _id: req.params.id,
      psychiatrist: req.user!.id,
    });

    if (!assessment) {
      res.status(404).json({ error: 'Assessment not found' });
      return;
    }

    const patient = await Patient.findById(assessment.patient);
    if (!patient) {
      res.status(404).json({ error: 'Patient not found' });
      return;
    }

    const psychiatrist = await User.findById(req.user!.id);
    const psychiatristName = psychiatrist
      ? `Dr. ${psychiatrist.firstName} ${psychiatrist.lastName}`
      : 'Unknown Psychiatrist';

    await generatePDFReport({ assessment, patient, psychiatristName }, res);
  } catch (err) {
    if (!res.headersSent) {
      res.status(500).json({ error: 'Failed to generate report' });
    }
  }
});

export default router;
