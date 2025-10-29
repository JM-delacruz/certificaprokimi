import mongoose from 'mongoose';

const ModuleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  pdfUrl: { type: String, required: true },
});

const QuestionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  options: { type: [String], required: true },
  correctIndex: { type: Number, required: true },
});

const CourseSchema = new mongoose.Schema({
  slug: { type: String, unique: true, required: true },
  title: { type: String, required: true },
  modules: [ModuleSchema],
  questions: [QuestionSchema],
  passingScore: { type: Number, default: 80 },
  price: { type: Number, required: true },
  duration: { type: Number, default: 60 },
}, { timestamps: true });

export default mongoose.models.Course || mongoose.model('Course', CourseSchema);
