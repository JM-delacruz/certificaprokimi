'use client';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { motion } from 'framer-motion';
import { CheckCircleIcon, QrCodeIcon } from '@heroicons/react/24/outline';
import QRCode from 'qrcode';

export default function CertPage() {
  const sp = useSearchParams();
  const sessionId = sp.get('session_id') || sp.get('paypal_order_id');
  const [url, setUrl] = useState('');
  const [qr, setQr] = useState('');

  useEffect(() => {
    if (!sessionId) return;
    fetch(`/api/generate-pdf?sessionId=${sessionId}`)
      .then((r) => r.json())
      .then(async (data) => {
        setUrl(data.url);
        const qrData = await QRCode.toDataURL(data.url);
        setQr(qrData);
      });
  }, [sessionId]);

  if (!url) return <p className="p-8">Generando certificado...</p>;

  return (
    <div className="min-h-screen gradient-bg p-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="text-center">
            <CheckCircleIcon className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-2">¡Pago confirmado!</h1>
            <p className="text-gray-600 mb-6">Tu certificado está listo para descargar.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                Descargar certificado
              </a>
              <button
                onClick={() => window.open(url, '_blank')}
                className="btn-secondary"
              >
                <QrCodeIcon className="w-5 h-5 mr-2" />
                Ver QR
              </button>
            </div>
            {qr && (
              <div className="mt-6 flex justify-center">
                <img src={qr} alt="QR certificado" className="w-32 h-32" />
              </div>
            )}
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
