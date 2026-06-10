import { Request, Response, NextFunction } from 'express';
import { AuditLog } from '../models/AuditLog';
import { Patient } from '../models/Patient';
import { Assessment } from '../models/Assessment';

export interface AuditRequest extends Request {
  user?: { id: string; role: string };
  oldDoc?: any;
}

// Deep diff function
export function calculateDiff(oldObj: any, newObj: any): Record<string, { old: any; new: any }> {
  const diff: Record<string, { old: any; new: any }> = {};
  
  if (!oldObj || !newObj) return diff;

  // Combine keys
  const keys = new Set([...Object.keys(oldObj), ...Object.keys(newObj)]);

  for (const key of keys) {
    // Skip internal Mongoose keys and metadata
    if (key === '_id' || key === 'updatedAt' || key === 'createdAt' || key === '__v' || key === 'psychiatrist') {
      continue;
    }
    
    const oldVal = oldObj[key];
    const newVal = newObj[key];

    // Simple comparison or deep stringify check for objects
    if (typeof oldVal === 'object' || typeof newVal === 'object') {
      if (JSON.stringify(oldVal) !== JSON.stringify(newVal)) {
        diff[key] = { old: oldVal, new: newVal };
      }
    } else if (oldVal !== newVal) {
      diff[key] = { old: oldVal, new: newVal };
    }
  }

  return diff;
}

export async function preAudit(req: AuditRequest, res: Response, next: NextFunction): Promise<void> {
  if (req.method !== 'PATCH' && req.method !== 'PUT') {
    return next();
  }

  try {
    const id = req.params.id;
    if (!id) {
      return next();
    }

    let oldDoc = null;
    if (req.originalUrl.includes('/patients')) {
      oldDoc = await Patient.findById(id).lean();
    } else if (req.originalUrl.includes('/assessments')) {
      oldDoc = await Assessment.findById(id).lean();
    }

    if (oldDoc) {
      req.oldDoc = oldDoc;
    }
  } catch (err) {
    console.error('Audit pre-fetch error:', err);
  }
  next();
}

export function postAudit(collectionName: 'Patient' | 'Assessment', action: string) {
  return (req: AuditRequest, res: Response, next: NextFunction): void => {
    const originalJson = res.json;

    res.json = function (body: any) {
      res.json = originalJson;

      // Log asynchronously after the request successfully returns 2xx status
      if (res.statusCode >= 200 && res.statusCode < 300 && req.oldDoc && body) {
        const userId = req.user?.id;
        const patientId = collectionName === 'Patient' 
          ? req.params.id 
          : (req.oldDoc.patient || body.patient);

        // Normalize values to JSON formats
        const oldVal = JSON.parse(JSON.stringify(req.oldDoc));
        const newVal = JSON.parse(JSON.stringify(body));

        const diff = calculateDiff(oldVal, newVal);

        if (Object.keys(diff).length > 0 && userId) {
          AuditLog.create({
            userId,
            patientId,
            action,
            collectionName,
            diff,
          }).catch((err) => {
            console.error('AuditLog creation failed:', err);
          });
        }
      }

      return originalJson.call(this, body);
    };

    next();
  };
}
