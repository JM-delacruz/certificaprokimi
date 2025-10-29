import mongoose from 'mongoose';

const CertificateSchema = new mongoose.Schema({
  courseSlug: { type: String, required: true },
  fullName: { type: String, required: true },
  dni: { type: String, required: true },
  email: { type: String, required: true },
  score: { type: Number, required: true },
  pdfUrl: { type: String },
  stripeSessionId: { type: String },
  paid: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.models.Certificate ||
  mongoose.model('Certificate', CertificateSchema);
