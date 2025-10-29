import { NextRequest, NextResponse } from 'next/server';
import Course from '@/models/Course';
import mongoose from 'mongoose';
import { courseSchema } from '@/lib/validations';

export async function GET() {
  await mongoose.connect(process.env.MONGODB_URI!);
  const courses = await Course.find().lean();
  return NextResponse.json(courses);
}

export async function POST(req: NextRequest) {
  await mongoose.connect(process.env.MONGODB_URI!);
  const body = await req.json();
  try {
    await courseSchema.validate(body);
  } catch (err: any) {
    return NextResponse.json({ error: err.errors }, { status: 400 });
  }
  const created = await Course.create(body);
  return NextResponse.json(created, { status: 201 });
}
