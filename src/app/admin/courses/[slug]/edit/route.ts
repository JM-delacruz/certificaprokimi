import { NextRequest, NextResponse } from 'next/server';
import Course from '@/models/Course';
import mongoose from 'mongoose';

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await mongoose.connect(process.env.MONGODB_URI!);
  const course = await Course.findOne({ slug }).lean();
  return NextResponse.json(course);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await mongoose.connect(process.env.MONGODB_URI!);
  const body = await req.json();
  const updated = await Course.findOneAndUpdate({ slug }, body, { new: true });
  return NextResponse.json(updated);
}
