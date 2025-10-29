import { NextRequest, NextResponse } from 'next/server';
import Course from '@/models/Course';
import mongoose from 'mongoose';

// GET – listar cursos
export async function GET() {
  await mongoose.connect(process.env.MONGODB_URI!);
  const courses = await Course.find().lean();
  return NextResponse.json(courses);
}

// POST – crear curso
export async function POST(req: NextRequest) {
  await mongoose.connect(process.env.MONGODB_URI!);
  const body = await req.json();
  const created = await Course.create(body);
  return NextResponse.json(created, { status: 201 });
}
