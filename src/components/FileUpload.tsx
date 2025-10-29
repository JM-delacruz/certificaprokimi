'use client';
import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { CloudArrowUpIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

interface Props {
  onUpload: (url: string) => void;
}

export default function FileUpload({ onUpload }: Props) {
  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;
    const form = new FormData();
    form.append('file', file);

    toast.loading('Subiendo PDF...');
    const res = await fetch('/api/upload', { method: 'POST', body: form });
    toast.dismiss();

    if (res.ok) {
      const { url } = await res.json();
      onUpload(url);
      toast.success('PDF subido');
    } else {
      toast.error('Error al subir');
    }
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
  });

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition ${
        isDragActive ? 'border-indigo-600 bg-indigo-50' : 'border-gray-300 hover:border-gray-400'
      }`}
    >
      <input {...getInputProps()} />
      <CloudArrowUpIcon className="mx-auto h-10 w-10 text-gray-400 mb-2" />
      <p className="text-sm text-gray-600">
        {isDragActive ? 'Suelta el PDF aquí' : 'Arrastra o click para subir PDF'}
      </p>
    </div>
  );
}
