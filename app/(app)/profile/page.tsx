import { auth } from '@/lib/auth';
import { logoutAction } from '@/actions/auth';
import { Shield, User, Settings, Package, FolderPlus, Users, Download, ChevronRight, LogOut, Bell } from 'lucide-react';
import Link from 'next/link';

export default async function ProfilePage() {
  const session = await auth();
  if (!session?.user) return null;
  const { fullName, role, id } = session.user;
  const username = fullName?.split(' ')[0]?.toLowerCase() || 'user';

  const roleBadge = {
    SUPER_ADMIN: { label: 'Super Admin', color: 'bg-violet-500/20 text-violet-400 border-violet-500/30' },
    ADMIN: { label: 'Admin', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
    INSPECTOR: { label: 'Petugas Inspeksi', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
  }[role] || { label: role, color: 'bg-slate-500/20 text-slate-400 border-slate-500/30' };

  return (
    <div className="p-4 pb-24 space-y-5">
      <h2 className="text-xl font-black text-white">Profil</h2>

      {/* User Card */}
      <div className="glass-card p-5 flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white text-xl font-black shadow-lg shadow-blue-500/20">
          {fullName?.charAt(0)?.toUpperCase() || 'U'}
        </div>
        <div>
          <h3 className="text-lg font-black text-white">{fullName}</h3>
          <span className={`inline-block mt-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border ${roleBadge.color}`}>
            {roleBadge.label}
          </span>
        </div>
      </div>

      {/* Admin Menu */}
      {(role === 'ADMIN' || role === 'SUPER_ADMIN') && (
        <div className="space-y-2">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Menu Administrator</p>
          <Link href="/inventory/add" className="glass-card p-4 flex items-center justify-between hover:border-blue-500/30 transition-all active:scale-[0.98] block">
            <div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center"><FolderPlus size={18} className="text-blue-400" /></div><span className="font-bold text-white text-sm">Tambah Aset Baru</span></div>
            <ChevronRight size={18} className="text-slate-600" />
          </Link>
        </div>
      )}

      {/* Super Admin Menu */}
      {role === 'SUPER_ADMIN' && (
        <div className="space-y-2">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Super Admin</p>
          <Link href="/admin/users" className="glass-card p-4 flex items-center justify-between hover:border-violet-500/30 transition-all active:scale-[0.98] block">
            <div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center"><Users size={18} className="text-violet-400" /></div><span className="font-bold text-white text-sm">Manajemen Pengguna</span></div>
            <ChevronRight size={18} className="text-slate-600" />
          </Link>
          <Link href="/admin/categories" className="glass-card p-4 flex items-center justify-between hover:border-amber-500/30 transition-all active:scale-[0.98] block">
            <div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center"><Package size={18} className="text-amber-400" /></div><span className="font-bold text-white text-sm">Kelola Kategori Aset</span></div>
            <ChevronRight size={18} className="text-slate-600" />
          </Link>
        </div>
      )}

      {/* Logout */}
      <form action={logoutAction}>
        <button type="submit" className="w-full glass-card p-4 flex items-center justify-center gap-3 text-red-400 font-bold hover:bg-red-500/10 hover:border-red-500/30 transition-all active:scale-[0.98] mt-6">
          <LogOut size={18} />
          Keluar Aplikasi
        </button>
      </form>
    </div>
  );
}
