import { Router, Response, Request } from 'express';
import { authenticate, AuthRequest } from '../middleware/auth';
import { runDiagnosticEngine, ICD11_RULES as ICD11_DATABASE } from '../services/diagnosticEngine';
import { ICD11Knowledge } from '../models/ICD11Knowledge';

const router = Router();
router.use(authenticate);

// GET /api/diagnostics/icd11 — full rule list
router.get('/icd11', (_req: Request, res: Response): void => {
  res.json({ diagnoses: ICD11_DATABASE });
});

// POST /api/diagnostics/run — run engine with raw symptoms
router.post('/run', (req: AuthRequest, res: Response): void => {
  try {
    const { symptoms } = req.body;
    if (!symptoms || typeof symptoms !== 'object') {
      res.status(400).json({ error: 'Symptoms object required' }); return;
    }
    const results = runDiagnosticEngine(symptoms);
    res.json({ results, count: results.length });
  } catch {
    res.status(500).json({ error: 'Diagnostic engine failed' });
  }
});

// GET /api/diagnostics/icd11/:code — specific rule
router.get('/icd11/:code', (req: Request, res: Response): void => {
  const diag = ICD11_DATABASE.find(d => d.code === req.params.code);
  if (!diag) { res.status(404).json({ error: 'Code not found' }); return; }
  res.json(diag);
});

// GET /api/diagnostics/knowledge — full knowledge entries from DB
router.get('/knowledge', async (_req: Request, res: Response): Promise<void> => {
  try {
    const entries = await ICD11Knowledge.find().lean();
    res.json({ entries });
  } catch {
    res.status(500).json({ error: 'Failed to fetch knowledge base' });
  }
});

// GET /api/diagnostics/knowledge/:code
router.get('/knowledge/:code', async (req: Request, res: Response): Promise<void> => {
  try {
    const entry = await ICD11Knowledge.findOne({ icdCode: req.params.code }).lean();
    if (!entry) { res.status(404).json({ error: 'Knowledge entry not found' }); return; }
    res.json(entry);
  } catch {
    res.status(500).json({ error: 'Failed to fetch knowledge entry' });
  }
});

export default router;
