import { Bell } from 'lucide-react';
import Link from 'next/link';

interface AppHeaderProps {
  user: {
    fullName: string;
    role: 'SUPER_ADMIN' | 'ADMIN' | 'INSPECTOR';
    username: string;
  };
}

function getRoleBadge(role: string) {
  switch (role) {
    case 'SUPER_ADMIN':
      return { label: 'Super Admin', className: 'role-super-admin' };
    case 'ADMIN':
      return { label: 'Admin', className: 'role-admin' };
    case 'INSPECTOR':
      return { label: 'Inspektor', className: 'role-inspector' };
    default:
      return { label: role, className: 'role-inspector' };
  }
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export default function AppHeader({ user }: AppHeaderProps) {
  const roleBadge = getRoleBadge(user.role);
  const initials = getInitials(user.fullName);

  return (
    <header className="sticky top-0 z-40 bg-[#0F172A]/80 backdrop-blur-2xl border-b border-white/[0.06]">
      <div className="flex items-center justify-between px-5 py-3 pt-safe">
        {/* Left: greeting */}
        <div className="flex-1 min-w-0">
          <p className="text-xs text-slate-500 font-medium">Selamat Bekerja,</p>
          <h2 className="text-base font-bold text-white truncate">
            {user.fullName}
          </h2>
          <span
            className={`status-badge mt-1 ${roleBadge.className}`}
          >
            {roleBadge.label}
          </span>
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-3 ml-3">
          {/* Notification bell */}
          <Link
            href="/notifications"
            className="relative touch-target rounded-xl hover:bg-white/5 transition-colors"
          >
            <Bell className="w-5 h-5 text-slate-400" />
            {/* Unread count badge */}
            <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-red-500 rounded-full flex items-center justify-center text-[9px] font-bold text-white shadow-lg shadow-red-500/30"
              style={{ width: 18, height: 18 }}
            >
              3
            </span>
          </Link>

          {/* Avatar */}
          <Link
            href="/profile"
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-blue-500/20 active:scale-95 transition-transform"
          >
            {initials}
          </Link>
        </div>
      </div>
    </header>
  );
}
