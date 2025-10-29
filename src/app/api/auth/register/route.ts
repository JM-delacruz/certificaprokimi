import { NextRequest, NextResponse } from 'next/server';
import User from '@/models/User';
import mongoose from 'mongoose';

export async function POST(req: NextRequest) {
  await mongoose.connect(process.env.MONGODB_URI!);
  const { email, password, role = 'user' } = await req.json();
  if (!email || !password) return NextResponse.json({ error: 'Faltan campos' }, { status: 400 });

  const exists = await User.findOne({ email });
  if (exists) return NextResponse.json({ error: 'Email ya registrado' }, { status: 409 });

  const user = await User.create({ email, password, role });
  return NextResponse.json({ id: user._id, email: user.email, role: user.role }, { status: 201 });
}
