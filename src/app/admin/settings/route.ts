import { NextRequest, NextResponse } from 'next/server';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

export async function PUT(req: NextRequest) {
  await mongoose.connect(process.env.MONGODB_URI!);
  const { email, password } = await req.json();
  if (!email || !password) return NextResponse.json({ error: 'Faltan campos' }, { status: 400 });

  const hashed = await bcrypt.hash(password, 12);
  await User.updateOne({ email }, { password: hashed });
  return NextResponse.json({ success: true });
}
