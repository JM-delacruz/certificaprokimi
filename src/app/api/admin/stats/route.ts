import { NextResponse } from 'next/server';
import Certificate from '@/models/Certificate';
import Course from '@/models/Course';
import mongoose from 'mongoose';

export async function GET() {
  await mongoose.connect(process.env.MONGODB_URI!);

  const courses = await Course.find().lean();
  const stats = await Promise.all(
    courses.map(async (c) => {
      const count = await Certificate.countDocuments({ courseSlug: c.slug, paid: true });
      return { name: c.title, value: count };
    })
  );

  return NextResponse.json(stats);
}
