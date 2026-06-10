import mongoose, { Document, Schema } from 'mongoose';

export interface IKnowledgeEntry extends Document {
  icdCode: string;
  disorderName: string;
  category: string;
  description: string;
  essentialFeatures: string[];
  boundaryWithNormality: string;
  diagnosticRequirements: {
    required: string[];
    supporting: string[];
    exclusions: string[];
    minRequired: number;
    minSupporting: number;
    minDurationDays: number;
    durationLabel: string;
    minSeverity: number;
    severityLabel: string;
  };
  differentialDiagnoses: { code: string; name: string; distinction: string }[];
  associatedFeatures: string[];
  severitySpecifiers: { level: string; description: string }[];
  courseSpecifiers: string[];
  developmentalPresentation: string;
  culturalConsiderations: string;
  genderRelatedFeatures: string;
  ageRelatedFeatures: string;
  functionalImpact: string;
  clinicalNotes: string;
  relatedDisorders: string[];
  references: string[];
}

const schema = new Schema<IKnowledgeEntry>({
  icdCode: { type: String, required: true, unique: true, index: true },
  disorderName: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  essentialFeatures: [String],
  boundaryWithNormality: String,
  diagnosticRequirements: {
    required: [String], supporting: [String], exclusions: [String],
    minRequired: Number, minSupporting: Number,
    minDurationDays: Number, durationLabel: String,
    minSeverity: Number, severityLabel: String,
  },
  differentialDiagnoses: [{ code: String, name: String, distinction: String, _id: false }],
  associatedFeatures: [String],
  severitySpecifiers: [{ level: String, description: String, _id: false }],
  courseSpecifiers: [String],
  developmentalPresentation: String,
  culturalConsiderations: String,
  genderRelatedFeatures: String,
  ageRelatedFeatures: String,
  functionalImpact: String,
  clinicalNotes: String,
  relatedDisorders: [String],
  references: [String],
}, { timestamps: true });

export const ICD11Knowledge = mongoose.model<IKnowledgeEntry>('ICD11Knowledge', schema);
