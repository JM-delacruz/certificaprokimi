import { NextRequest, NextResponse } from 'next/server';
import Course from '@/models/Course';
import mongoose from 'mongoose';

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await mongoose.connect(process.env.MONGODB_URI!);
  const deleted = await Course.findOneAndDelete({ slug });
  if (!deleted) return NextResponse.json({ error: 'No encontrado' }, { status: 404 });
  return NextResponse.json({ success: true });
}
