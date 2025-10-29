'use client';
import { useEffect, useState } from 'react';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import BackButton from '@/components/BackButton';
import { DocumentDuplicateIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';

type Cert = {
  _id: string;
  fullName: string;
  courseSlug: string;
  score: number;
  paid: boolean;
  createdAt: string;
  pdfUrl?: string;
};

export default function CertificatesPage() {
  const [certs, setCerts] = useState<Cert[]>([]);

  useEffect(() => {
    fetch('/api/admin/certificates')
      .then((r) => r.json())
      .then(setCerts);
  }, []);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <BackButton />
      <h2 className="text-2xl font-bold">Certificados emitidos</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {certs.map((c) => (
          <Card key={c._id} className="flex flex-col justify-between">
            <div>
              <p className="font-semibold">{c.fullName}</p>
              <p className="text-sm text-gray-600">Curso: {c.courseSlug}</p>
              <p className="text-sm text-gray-600">Nota: {c.score}%</p>
              <p className="text-xs text-gray-500">{new Date(c.createdAt).toLocaleDateString()}</p>
            </div>
            <div className="flex gap-2 mt-4">
              {c.pdfUrl && (
                <a href={c.pdfUrl} target="_blank" rel="noreferrer" className="btn-secondary flex-1 text-center">
                  <ArrowDownTrayIcon className="w-4 h-4 inline mr-1" />
                  Descargar
                </a>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
