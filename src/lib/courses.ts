import Course from '@/models/Course';
import mongoose from 'mongoose';

export async function getCourse(slug: string) {
  await mongoose.connect(process.env.MONGODB_URI!);
  return Course.findOne({ slug }).lean();
}
