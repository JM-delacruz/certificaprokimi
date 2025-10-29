import { NextRequest, NextResponse } from 'next/server';
import User from '@/models/User';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';

export async function POST(req: NextRequest) {
  await mongoose.connect(process.env.MONGODB_URI!);
  const { email, password } = await req.json();
  if (!email || !password) return NextResponse.json({ error: 'Faltan campos' }, { status: 400 });

  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    return NextResponse.json({ error: 'Credenciales inválidas' }, { status: 401 });
  }

  const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, process.env.JWT_SECRET!, { expiresIn: '7d' });
  return NextResponse.json({ token, user: { id: user._id, email: user.email, role: user.role } });
}
