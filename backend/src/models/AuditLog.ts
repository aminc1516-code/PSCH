import mongoose, { Document, Schema } from 'mongoose';

export interface IAuditLog extends Document {
  userId: mongoose.Types.ObjectId;
  patientId?: mongoose.Types.ObjectId;
  action: string;
  collectionName: string;
  timestamp: Date;
  diff: Record<string, { old: any; new: any }>;
}

const auditLogSchema = new Schema<IAuditLog>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    patientId: { type: Schema.Types.ObjectId, ref: 'Patient' },
    action: { type: String, required: true },
    collectionName: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
    diff: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: false }
);

auditLogSchema.index({ userId: 1, timestamp: -1 });
auditLogSchema.index({ patientId: 1, timestamp: -1 });

export const AuditLog = mongoose.model<IAuditLog>('AuditLog', auditLogSchema);
