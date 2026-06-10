import mongoose, { Document, Schema } from 'mongoose';

export interface IPatient extends Document {
  _id: mongoose.Types.ObjectId;
  patientId: string;
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  gender: 'male' | 'female' | 'other';
  nationalId?: string;
  phone?: string;
  email?: string;
  address?: string;
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
  };
  referralSource?: string;
  psychiatrist: mongoose.Types.ObjectId;
  isActive: boolean;
  notes?: string;
  maritalStatus?: 'single' | 'married' | 'divorced' | 'widowed' | 'other' | '';
  livingArrangement?: string;
  medicalHistory?: string;
  employmentIssues?: string;
  createdAt: Date;
  updatedAt: Date;
}

const patientSchema = new Schema<IPatient>(
  {
    patientId: {
      type: String,
      unique: true,
      required: true,
    },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    dateOfBirth: { type: Date, required: true },
    gender: { type: String, enum: ['male', 'female', 'other'], required: true },
    nationalId: { type: String, trim: true },
    phone: { type: String, trim: true },
    email: { type: String, trim: true, lowercase: true },
    address: { type: String, trim: true },
    emergencyContact: {
      name: String,
      relationship: String,
      phone: String,
    },
    referralSource: { type: String, trim: true },
    maritalStatus: { type: String, enum: ['single', 'married', 'divorced', 'widowed', 'other', ''], default: '' },
    livingArrangement: { type: String, trim: true },
    medicalHistory: { type: String, trim: true },
    employmentIssues: { type: String, trim: true },
    psychiatrist: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isActive: { type: Boolean, default: true },
    notes: { type: String },
  },
  { timestamps: true }
);

// Auto-generate patientId
patientSchema.pre('validate', async function (next) {
  if (!this.patientId) {
    const year = new Date().getFullYear();
    const count = await mongoose.model('Patient').countDocuments();
    this.patientId = `PSY-${year}-${String(count + 1).padStart(5, '0')}`;
  }
  next();
});

patientSchema.index({ psychiatrist: 1, createdAt: -1 });
patientSchema.index({ patientId: 1 });

export const Patient = mongoose.model<IPatient>('Patient', patientSchema);
