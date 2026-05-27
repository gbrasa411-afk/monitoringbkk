import Link from 'next/link';
import {
  QrCode,
  Package,
  AlertTriangle,
  ClipboardCheck,
  Wrench,
  ArrowRight,
  Clock,
  User,
  CheckCircle,
} from 'lucide-react';
// import { auth } from '@/lib/auth';
// import { db } from '@/lib/db';

// Mock data for UI development
const stats = {
  totalAssets: 156,
  needsAction: 12,
  inspectionsThisMonth: 43,
  upcomingServices: 8,
};

const recentActivities = [
  {
    id: '1',
    assetName: 'Excavator CAT 320D',
    assetId: 'HE-001',
    inspector: 'Ahmad Fauzi',
    date: '2026-05-27T10:30:00',
    status: 'Normal',
  },
  {
    id: '2',
    assetName: 'Dump Truck Hino',
    assetId: 'KD-003',
    inspector: 'Budi Santoso',
    date: '2026-05-27T09:15:00',
    status: 'Perlu Perbaikan',
  },
  {
    id: '3',
    assetName: 'Genset Cummins 500KVA',
    assetId: 'GS-002',
    inspector: 'Ahmad Fauzi',
    date: '2026-05-26T16:45:00',
    status: 'Normal',
  },
  {
    id: '4',
    assetName: 'Crane Tadano 25T',
    assetId: 'HE-005',
    inspector: 'Dewi Sari',
    date: '2026-05-26T14:20:00',
    status: 'Rusak Berat',
  },
  {
    id: '5',
    assetName: 'Forklift Toyota 3T',
    assetId: 'HE-008',
    inspector: 'Budi Santoso',
    date: '2026-05-26T11:00:00',
    status: 'Normal',
  },
];

function getStatusStyle(status: string) {
  switch (status) {
    case 'Normal':
      return 'status-normal';
    case 'Perlu Perbaikan':
      return 'status-warning';
    case 'Rusak Berat':
      return 'status-danger';
    default:
      return 'status-neutral';
  }
}

function getStatusIcon(status: string) {
  switch (status) {
    case 'Normal':
      return <CheckCircle className="w-4 h-4 text-green-400" />;
    case 'Perlu Perbaikan':
      return <AlertTriangle className="w-4 h-4 text-amber-400" />;
    case 'Rusak Berat':
      return <AlertTriangle className="w-4 h-4 text-red-400" />;
    default:
      return <Clock className="w-4 h-4 text-slate-400" />;
  }
}

function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffMins = Math.floor(diffMs / (1000 * 60));

  if (diffMins < 60) return `${diffMins} menit lalu`;
  if (diffHours < 24) return `${diffHours} jam lalu`;
  return `${Math.floor(diffHours / 24)} hari lalu`;
}

export default function DashboardPage() {
  return (
    <div className="px-5 py-4 space-y-6 stagger-children">
      {/* Hero Card - Start Inspection CTA */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-5 shadow-xl shadow-blue-900/30">
        {/* Decorative circles */}
        <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-white/10" />
        <div className="absolute -bottom-4 -right-16 w-40 h-40 rounded-full bg-white/5" />

        <div className="relative z-10">
          <h3 className="text-lg font-bold text-white mb-1">
            Mulai Inspeksi Aset
          </h3>
          <p className="text-sm text-blue-200/80 mb-4">
            Scan QR code atau masukkan ID peralatan
          </p>
          <Link
            href="/inspection/scan"
            className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold text-sm py-3 px-5 rounded-xl
                       hover:bg-blue-50 active:scale-95 transition-all duration-200 shadow-lg"
          >
            <QrCode className="w-5 h-5" />
            Mulai Inspeksi
          </Link>
        </div>
      </div>

      {/* Stats Grid 2x2 */}
      <div className="grid grid-cols-2 gap-3">
        {/* Total Aset */}
        <div className="glass-card p-4">
          <div className="w-10 h-10 rounded-xl bg-blue-500/15 flex items-center justify-center mb-3">
            <Package className="w-5 h-5 text-blue-400" />
          </div>
          <p className="text-2xl font-black text-white">{stats.totalAssets}</p>
          <p className="text-xs text-slate-400 font-medium mt-0.5">Total Aset</p>
        </div>

        {/* Perlu Tindakan */}
        <div className="glass-card p-4">
          <div className="w-10 h-10 rounded-xl bg-red-500/15 flex items-center justify-center mb-3">
            <AlertTriangle className="w-5 h-5 text-red-400" />
          </div>
          <p className="text-2xl font-black text-white">{stats.needsAction}</p>
          <p className="text-xs text-slate-400 font-medium mt-0.5">Perlu Tindakan</p>
        </div>

        {/* Inspeksi Bulan Ini */}
        <div className="glass-card p-4">
          <div className="w-10 h-10 rounded-xl bg-green-500/15 flex items-center justify-center mb-3">
            <ClipboardCheck className="w-5 h-5 text-green-400" />
          </div>
          <p className="text-2xl font-black text-white">{stats.inspectionsThisMonth}</p>
          <p className="text-xs text-slate-400 font-medium mt-0.5">Inspeksi Bulan Ini</p>
        </div>

        {/* Service Mendatang */}
        <div className="glass-card p-4">
          <div className="w-10 h-10 rounded-xl bg-violet-500/15 flex items-center justify-center mb-3">
            <Wrench className="w-5 h-5 text-violet-400" />
          </div>
          <p className="text-2xl font-black text-white">{stats.upcomingServices}</p>
          <p className="text-xs text-slate-400 font-medium mt-0.5">Service Mendatang</p>
        </div>
      </div>

      {/* Aktivitas Terkini */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-bold text-white">Aktivitas Terkini</h3>
          <Link
            href="/inspection"
            className="flex items-center gap-1 text-xs text-blue-400 font-semibold hover:text-blue-300 transition-colors"
          >
            Lihat Semua
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="space-y-2.5">
          {recentActivities.map((activity, index) => (
            <Link
              key={activity.id}
              href={`/inventory/${activity.assetId}`}
              className="glass-card-hover flex items-center gap-3.5 p-3.5"
              style={{ animationDelay: `${0.3 + index * 0.05}s` }}
            >
              {/* Status icon */}
              <div className="flex-shrink-0">
                {getStatusIcon(activity.status)}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  {activity.assetName}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[11px] text-slate-500 font-mono">
                    {activity.assetId}
                  </span>
                  <span className="text-slate-700">•</span>
                  <span className="flex items-center gap-1 text-[11px] text-slate-500">
                    <User className="w-3 h-3" />
                    {activity.inspector}
                  </span>
                </div>
              </div>

              {/* Right */}
              <div className="flex flex-col items-end gap-1 flex-shrink-0">
                <span className={`status-badge ${getStatusStyle(activity.status)}`}>
                  {activity.status}
                </span>
                <span className="text-[10px] text-slate-600">
                  {formatRelativeTime(activity.date)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
