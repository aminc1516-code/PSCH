import mongoose, { Document, Schema } from 'mongoose';

export interface ISymptomData {
  present: boolean;
  severity: number;
  duration: string;
  frequency: string;
  notes: string;
}

export interface IDiagnosticResult {
  code: string;
  name: string;
  score: number;
  rawScore?: number;
  confidence: 'high' | 'moderate' | 'low';
  matchedRequired: string[];
  matchedSupporting: string[];
  missingRequired: string[];
  missingSupporting: string[];
  contradictory?: string[];
  description: string;
  differential: string[];
  durationMet?: boolean;
  durationNote?: string;
  severityMet?: boolean;
  severityNote?: string;
  symptomContributions?: { symptom: string; contribution: number; reason: string }[];
  cappedByDuration?: boolean;
  cappedByFunctional?: boolean;
  dsm5Code?: string;
  dsm5Name?: string;
  specifiers?: string[];
  warning?: string;
}

export interface IConfirmedDiagnosis {
  code: string;
  name: string;
  score: number;
  confirmedAt: Date;
  confirmedBy: mongoose.Types.ObjectId;
  notes?: string;
}

export interface IAssessment extends Document {
  _id: mongoose.Types.ObjectId;
  patient: mongoose.Types.ObjectId;
  psychiatrist: mongoose.Types.ObjectId;
  sessionDate: Date;
  sessionNumber: number;
  
  chiefComplaint: any;
  mood: any;
  anxiety: any;
  sleep: any;
  appetite: any;
  psychotic: any;
  ocd: any;
  speech: any;
  thoughtProcess: any;
  cognition: any;
  behavior: any;
  risk: any;
  substanceUse: any;
  functional: any;
  trauma: any;
  familyHistory: any;
  clinicalNotes: any;

  diagnosticResults: IDiagnosticResult[];
  confirmedDiagnosis?: IConfirmedDiagnosis;
  medications: string;
  followUpRecommendations: string;
  followUpDate?: Date;
  riskLevel: 'none' | 'low' | 'moderate' | 'high' | 'critical';
  status: 'draft' | 'completed' | 'reviewed';
  createdAt: Date;
  updatedAt: Date;
}

const diagnosticResultSchema = new Schema<IDiagnosticResult>(
  {
    code: { type: String, required: true },
    name: { type: String, required: true },
    score: { type: Number, required: true },
    rawScore: { type: Number },
    confidence: { type: String, enum: ['high', 'moderate', 'low'], required: true },
    matchedRequired: [String],
    matchedSupporting: [String],
    missingRequired: [String],
    missingSupporting: [String],
    contradictory: [String],
    description: { type: String },
    differential: [String],
    durationMet: { type: Boolean },
    durationNote: { type: String },
    severityMet: { type: Boolean },
    severityNote: { type: String },
    cappedByDuration: { type: Boolean },
    cappedByFunctional: { type: Boolean },
    dsm5Code: { type: String },
    dsm5Name: { type: String },
    specifiers: [String],
    warning: { type: String },
  },
  { _id: false }
);

const assessmentSchema = new Schema<IAssessment>(
  {
    patient: { type: Schema.Types.ObjectId, ref: 'Patient', required: true },
    psychiatrist: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    sessionDate: { type: Date, default: Date.now },
    sessionNumber: { type: Number, default: 1 },
    
    // We use Mixed types for the highly nested granular forms to avoid excessive Mongoose schema definitions
    // The strict typing is handled by TypeScript in the frontend types
    chiefComplaint: { type: Schema.Types.Mixed, default: {} },
    mood: { type: Schema.Types.Mixed, default: {} },
    anxiety: { type: Schema.Types.Mixed, default: {} },
    sleep: { type: Schema.Types.Mixed, default: {} },
    appetite: { type: Schema.Types.Mixed, default: {} },
    psychotic: { type: Schema.Types.Mixed, default: {} },
    ocd: { type: Schema.Types.Mixed, default: {} },
    speech: { type: Schema.Types.Mixed, default: {} },
    thoughtProcess: { type: Schema.Types.Mixed, default: {} },
    cognition: { type: Schema.Types.Mixed, default: {} },
    behavior: { type: Schema.Types.Mixed, default: {} },
    risk: { type: Schema.Types.Mixed, default: {} },
    substanceUse: { type: Schema.Types.Mixed, default: {} },
    functional: { type: Schema.Types.Mixed, default: {} },
    trauma: { type: Schema.Types.Mixed, default: {} },
    familyHistory: { type: Schema.Types.Mixed, default: {} },
    clinicalNotes: { type: Schema.Types.Mixed, default: {} },

    diagnosticResults: [diagnosticResultSchema],
    confirmedDiagnosis: {
      code: String,
      name: String,
      score: Number,
      confirmedAt: Date,
      confirmedBy: { type: Schema.Types.ObjectId, ref: 'User' },
      notes: String,
    },
    medications: { type: String, default: '' },
    followUpRecommendations: { type: String, default: '' },
    followUpDate: { type: Date },
    
    riskLevel: {
      type: String,
      enum: ['none', 'low', 'moderate', 'high', 'critical'],
      default: 'none',
    },
    status: {
      type: String,
      enum: ['draft', 'completed', 'reviewed'],
      default: 'draft',
    },
  },
  { timestamps: true }
);

// Auto-calculate session number
assessmentSchema.pre('save', async function (next) {
  if (this.isNew) {
    const count = await mongoose.model('Assessment').countDocuments({
      patient: this.patient,
    });
    this.sessionNumber = count + 1;
  }
  next();
});

// Auto-calculate risk level from new structure
assessmentSchema.pre('save', function (next) {
  let hasHighRisk = false;
  let maxRiskLvl = 'none';

  if (this.risk) {
    if (this.risk.suicideRiskLevel === 'immediate' || this.risk.violenceRisk === 'high') {
      hasHighRisk = true;
      maxRiskLvl = 'critical';
    } else if (this.risk.suicideRiskLevel === 'high') {
      hasHighRisk = true;
      maxRiskLvl = 'high';
    } else if (this.risk.suicideRiskLevel === 'moderate' || this.risk.violenceRisk === 'moderate') {
      hasHighRisk = true;
      maxRiskLvl = 'moderate';
    }
  }

  this.riskLevel = maxRiskLvl as any;
  next();
});

assessmentSchema.index({ patient: 1, sessionDate: -1 });
assessmentSchema.index({ psychiatrist: 1, sessionDate: -1 });
assessmentSchema.index({ riskLevel: 1 });

export const Assessment = mongoose.model<IAssessment>('Assessment', assessmentSchema);
