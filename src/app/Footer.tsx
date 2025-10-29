'use client';
import { motion } from 'framer-motion';
import { HeartIcon } from '@heroicons/react/24/outline';

export default function Footer() {
  return (
    <motion.footer
      className="bg-white border-t border-gray-200 py-6 mt-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-600">
        <p className="flex items-center justify-center gap-1">
          Hecho con <HeartIcon className="w-4 h-4 text-red-500" /> por CertificaProKimi © {new Date().getFullYear()}
        </p>
      </div>
    </motion.footer>
  );
}
