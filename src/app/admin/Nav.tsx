'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AcademicCapIcon,
  ChartBarIcon,
  DocumentDuplicateIcon,
  CurrencyEuroIcon,
} from '@heroicons/react/24/outline';

const links = [
  { name: 'Cursos', href: '/admin/courses', icon: AcademicCapIcon },
  { name: 'Estadísticas', href: '/admin/stats', icon: ChartBarIcon },
  { name: 'Certificados', href: '/admin/certificates', icon: DocumentDuplicateIcon },
  { name: 'Pagos', href: '/admin/payments', icon: CurrencyEuroIcon },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="w-64 bg-white border-r border-gray-200 p-4">
      <ul className="space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const active = pathname.startsWith(link.href);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                  active ? 'bg-indigo-50 text-indigo-700' : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{link.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
