'use client';
import { useRouter } from 'next/navigation';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';

export default function BackButton() {
  const router = useRouter();
  return (
    <button
      onClick={() => router.back()}
      className="btn-secondary mb-4 flex items-center gap-2"
    >
      <ArrowLeftIcon className="w-4 h-4" />
      Atrás
    </button>
  );
}
