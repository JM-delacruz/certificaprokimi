import { NextRequest, NextResponse } from 'next/server';
import Course from '@/models/Course';
import mongoose from 'mongoose';

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await mongoose.connect(process.env.MONGODB_URI!);
  await Course.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}
