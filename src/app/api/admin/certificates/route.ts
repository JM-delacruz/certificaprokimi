import { NextResponse } from 'next/server';
import Certificate from '@/models/Certificate';
import mongoose from 'mongoose';

export async function GET() {
  await mongoose.connect(process.env.MONGODB_URI!);
  const certs = await Certificate.find({ paid: true }).lean();
  return NextResponse.json(certs);
}
