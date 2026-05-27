'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Package,
  ClipboardCheck,
  Calendar,
  User,
} from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Beranda', icon: Home },
  { href: '/inventory', label: 'Inventaris', icon: Package },
  { href: '/inspection', label: 'Inspeksi', icon: ClipboardCheck },
  { href: '/schedule', label: 'Jadwal', icon: Calendar },
  { href: '/profile', label: 'Profil', icon: User },
] as const;

export default function BottomNav() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === '/dashboard';
    return pathname.startsWith(href);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50">
      <div className="bg-[#0F172A]/80 backdrop-blur-2xl border-t border-white/[0.08] pb-safe">
        <div className="flex items-center justify-around h-[70px] max-w-lg mx-auto px-2">
          {navItems.map((item) => {
            const active = isActive(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex flex-col items-center justify-center gap-0.5 w-16 h-14
                  transition-all duration-200 active:scale-90 relative
                  ${active ? 'text-blue-400' : 'text-slate-500'}
                `}
              >
                <div className="relative">
                  <Icon
                    className={`w-5.5 h-5.5 transition-all duration-200 ${
                      active ? 'stroke-[2.5]' : 'stroke-[1.8]'
                    }`}
                    style={{ width: 22, height: 22 }}
                  />
                  {/* Active glow dot */}
                  {active && (
                    <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-blue-400 rounded-full shadow-[0_0_6px_2px_rgba(96,165,250,0.6)]" />
                  )}
                </div>
                <span
                  className={`text-[10px] font-semibold transition-all duration-200 ${
                    active ? 'text-blue-400' : 'text-slate-500'
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
