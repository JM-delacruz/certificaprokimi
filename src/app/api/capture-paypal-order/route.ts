import { NextRequest, NextResponse } from 'next/server';
import Certificate from '@/models/Certificate';
import mongoose from 'mongoose';

export async function POST(req: NextRequest) {
  const { orderID } = await req.json();

  const res = await fetch(`${process.env.PAYPAL_API_URL}/v2/checkout/orders/${orderID}/capture`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${await getAccessToken()}`, // reutiliza función del bloque 13
    },
  });
  const data = await res.json();

  const meta = JSON.parse(data.purchase_units[0].custom_id);
  await mongoose.connect(process.env.MONGODB_URI!);
  await Certificate.create({
    courseSlug: meta.courseSlug,
    fullName: meta.name,
    dni: meta.dni,
    email: meta.email,
    score: Number(meta.score),
    paid: true,
  });

  return NextResponse.json({ success: true });
}

async function getAccessToken() {
  const res = await fetch(`${process.env.PAYPAL_API_URL}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Authorization': 'Basic ' + Buffer.from(`${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`).toString('base64'),
    },
    body: 'grant_type=client_credentials',
  });
  const data = await res.json();
  return data.access_token;
}
