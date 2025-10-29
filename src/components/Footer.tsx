import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8 text-center text-sm text-gray-600 dark:text-gray-400">
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-4">
          <Link href="/privacy">Privacidad</Link>
          <Link href="/terms">Términos</Link>
          <Link href="/contact">Contacto</Link>
        </div>
        <p>© 2025 CertificaProKimi. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
