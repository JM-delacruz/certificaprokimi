import { NextRequest, NextResponse } from 'next/server';

const PAYPAL_API = process.env.PAYPAL_API_URL!;
const CLIENT_ID = process.env.PAYPAL_CLIENT_ID!;
const CLIENT_SECRET = process.env.PAYPAL_CLIENT_SECRET!;

async function getAccessToken() {
  const res = await fetch(`${PAYPAL_API}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Authorization': 'Basic ' + Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64'),
    },
    body: 'grant_type=client_credentials',
  });
  const data = await res.json();
  return data.access_token;
}

export async function POST(req: NextRequest) {
  const { courseSlug, name, dni, email, score } = await req.json();
  const accessToken = await getAccessToken();

  const order = await fetch(`${PAYPAL_API}/v2/checkout/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`,
    },
    body: JSON.stringify({
      intent: 'CAPTURE',
      purchase_units: [
        {
          amount: { currency_code: 'EUR', value: '20.00' },
          description: `Certificado ${courseSlug}`,
          custom_id: JSON.stringify({ courseSlug, name, dni, email, score }),
        },
      ],
    }),
  }).then((r) => r.json());

  return NextResponse.json({ id: order.id });
}
