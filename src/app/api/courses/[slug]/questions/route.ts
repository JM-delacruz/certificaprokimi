import { NextResponse } from 'next/server';
import Course from '@/models/Course';
import mongoose from 'mongoose';

export async function GET(
  _: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params; // ← await aquí
  await mongoose.connect(process.env.MONGODB_URI!);
  const course = await Course.findOne({ slug }).lean();
  if (!course) return NextResponse.json([], { status: 404 });
  const shuffled = course.questions.sort(() => 0.5 - Math.random()).slice(0, 10);
  return NextResponse.json(shuffled);
}
