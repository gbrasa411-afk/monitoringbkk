import { auth } from '@/lib/auth';
import { db } from '@/db';
import { assets, categories, vehicleServices } from '@/db/schema';
import { eq, and, lt, gt, sql, or } from 'drizzle-orm';
import { Calendar, AlertTriangle, Clock, Wrench, MapPin } from 'lucide-react';
import Link from 'next/link';

export default async function SchedulePage() {
  const session = await auth();
  if (!session) return null;

  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  const twentyDaysAgo = new Date(now.getTime() - 20 * 24 * 60 * 60 * 1000);
  const ninetyDaysAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);

  // Overdue inspections (>30 days or never inspected)
  const overdueAssets = await db
    .select({ id: assets.id, name: assets.name, location: assets.location, lastStatus: assets.lastStatus, lastInspectedAt: assets.lastInspectedAt, categoryName: categories.name })
    .from(assets)
    .leftJoin(categories, eq(assets.categoryId, categories.id))
    .where(and(eq(assets.isActive, true), or(lt(assets.lastInspectedAt, thirtyDaysAgo), eq(assets.lastStatus, 'Belum Diinspeksi'))));

  // Upcoming (20-30 days)
  const upcomingAssets = await db
    .select({ id: assets.id, name: assets.name, location: assets.location, lastInspectedAt: assets.lastInspectedAt, categoryName: categories.name })
    .from(assets)
    .leftJoin(categories, eq(assets.categoryId, categories.id))
    .where(and(eq(assets.isActive, true), gt(assets.lastInspectedAt, thirtyDaysAgo), lt(assets.lastInspectedAt, twentyDaysAgo)));

  // Vehicle service due (>90 days)
  const vehicleAssets = await db
    .select({ id: assets.id, name: assets.name, location: assets.location, plateNumber: assets.plateNumber, categoryName: categories.name })
    .from(assets)
    .leftJoin(categories, eq(assets.categoryId, categories.id))
    .where(and(eq(assets.isActive, true), eq(categories.name, 'Kendaraan')));

  const getDaysSince = (date: Date | null) => {
    if (!date) return 999;
    return Math.ceil((now.getTime() - new Date(date).getTime()) / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="p-4 pb-24 space-y-5">
      <h2 className="text-xl font-black text-white">Jadwal & Monitoring</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-2">
        <div className="glass-card p-3 border-red-500/20">
          <div className="flex items-center gap-1 mb-1"><AlertTriangle size={12} className="text-red-400" /><p className="text-[9px] font-bold text-red-400 uppercase">Terlambat</p></div>
          <p className="text-xl font-black text-red-400">{overdueAssets.length}</p>
        </div>
        <div className="glass-card p-3 border-amber-500/20">
          <div className="flex items-center gap-1 mb-1"><Clock size={12} className="text-amber-400" /><p className="text-[9px] font-bold text-amber-400 uppercase">Segera</p></div>
          <p className="text-xl font-black text-amber-400">{upcomingAssets.length}</p>
        </div>
        <div className="glass-card p-3 border-violet-500/20">
          <div className="flex items-center gap-1 mb-1"><Wrench size={12} className="text-violet-400" /><p className="text-[9px] font-bold text-violet-400 uppercase">Service</p></div>
          <p className="text-xl font-black text-violet-400">{vehicleAssets.length}</p>
        </div>
      </div>

      {/* Overdue Section */}
      {overdueAssets.length > 0 && (
        <div>
          <h3 className="text-sm font-bold text-red-400 uppercase tracking-wider mb-3 flex items-center gap-2"><AlertTriangle size={16} /> Terlambat Inspeksi</h3>
          <div className="space-y-2">
            {overdueAssets.map((a) => (
              <Link key={a.id} href={`/inspection/${a.id}`} className="glass-card p-4 flex items-center gap-3 border-red-500/10 hover:border-red-500/30 transition-all block active:scale-[0.98]">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center"><AlertTriangle size={18} className="text-red-400" /></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white truncate">{a.name}</p>
                  <p className="text-[10px] text-slate-500 font-bold">{a.id} • {a.categoryName}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-black text-red-400">{a.lastInspectedAt ? `${getDaysSince(a.lastInspectedAt)}h` : '—'}</p>
                  <p className="text-[9px] text-slate-600">lalu</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Upcoming Section */}
      {upcomingAssets.length > 0 && (
        <div>
          <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-2"><Clock size={16} /> Segera Diinspeksi</h3>
          <div className="space-y-2">
            {upcomingAssets.map((a) => (
              <Link key={a.id} href={`/inspection/${a.id}`} className="glass-card p-4 flex items-center gap-3 border-amber-500/10 hover:border-amber-500/30 transition-all block active:scale-[0.98]">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center"><Clock size={18} className="text-amber-400" /></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white truncate">{a.name}</p>
                  <p className="text-[10px] text-slate-500 font-bold">{a.id} • {a.categoryName}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-black text-amber-400">{getDaysSince(a.lastInspectedAt)}h</p>
                  <p className="text-[9px] text-slate-600">lalu</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Vehicle Service */}
      {vehicleAssets.length > 0 && (
        <div>
          <h3 className="text-sm font-bold text-violet-400 uppercase tracking-wider mb-3 flex items-center gap-2"><Wrench size={16} /> Monitoring Service Kendaraan</h3>
          <div className="space-y-2">
            {vehicleAssets.map((a) => (
              <Link key={a.id} href={`/inventory/${a.id}`} className="glass-card p-4 flex items-center gap-3 border-violet-500/10 hover:border-violet-500/30 transition-all block active:scale-[0.98]">
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center"><Wrench size={18} className="text-violet-400" /></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white truncate">{a.name}</p>
                  <p className="text-[10px] text-slate-500 font-bold">{a.id} • {a.plateNumber || '-'}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {overdueAssets.length === 0 && upcomingAssets.length === 0 && vehicleAssets.length === 0 && (
        <div className="text-center py-16">
          <Calendar size={48} className="text-slate-700 mx-auto mb-4" />
          <p className="text-slate-500 font-bold">Belum ada jadwal inspeksi</p>
        </div>
      )}
    </div>
  );
}
