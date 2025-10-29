'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AcademicCapIcon,
  ChartBarIcon,
  DocumentDuplicateIcon,
  CurrencyEuroIcon,
  CogIcon,
} from '@heroicons/react/24/outline';

const links = [
  { name: 'Cursos', href: '/admin/courses', icon: AcademicCapIcon },
  { name: 'Estadísticas', href: '/admin/stats', icon: ChartBarIcon },
  { name: 'Certificados', href: '/admin/certificates', icon: DocumentDuplicateIcon },
  { name: 'Pagos', href: '/admin/payments', icon: CurrencyEuroIcon },
  { name: 'Ajustes', href: '/admin/settings', icon: CogIcon },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="w-20 md:w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-4 flex flex-col gap-2">
      <div className="mb-6 text-center">
        <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">CPK</span>
      </div>
      <ul className="space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const active = pathname.startsWith(link.href);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                  active ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="hidden md:inline">{link.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
