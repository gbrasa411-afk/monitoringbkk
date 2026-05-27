import Link from 'next/link';
import {
  MapPin,
  Car,
  Tag,
  Calendar,
  User,
  ClipboardCheck,
  Wrench,
  QrCode,
  Clock,
  ChevronRight,
  CheckCircle,
  AlertTriangle,
} from 'lucide-react';
import PageHeader from '@/components/layout/page-header';

// Mock data - will be replaced by DB query
const asset = {
  id: 'KD-001',
  name: 'Dump Truck Hino FM260',
  category: 'Kendaraan',
  type: 'Dump Truck',
  location: 'Site A - Area Tambang',
  noPolisi: 'B 1234 ABC',
  status: 'Normal',
  lastInspection: {
    date: '2026-05-25',
    inspector: 'Ahmad Fauzi',
  },
  nextInspectionDue: '2026-06-25',
  recentInspections: [
    {
      id: '1',
      date: '2026-05-25',
      inspector: 'Ahmad Fauzi',
      status: 'Normal',
      itemsChecked: 12,
      itemsFailed: 0,
    },
    {
      id: '2',
      date: '2026-04-20',
      inspector: 'Budi Santoso',
      status: 'Perlu Perbaikan',
      itemsChecked: 12,
      itemsFailed: 2,
    },
    {
      id: '3',
      date: '2026-03-18',
      inspector: 'Ahmad Fauzi',
      status: 'Normal',
      itemsChecked: 12,
      itemsFailed: 0,
    },
  ],
};

function getStatusStyle(status: string) {
  switch (status) {
    case 'Normal': return 'status-normal';
    case 'Perlu Perbaikan': return 'status-warning';
    case 'Rusak Berat': return 'status-danger';
    default: return 'status-neutral';
  }
}

export default function AssetDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="pb-4">
      <PageHeader title="Detail Aset" showBack backHref="/inventory" />

      <div className="px-5 space-y-4">
        {/* Main info card */}
        <div className="glass-card p-5 space-y-4">
          {/* Asset ID */}
          <div className="flex items-center justify-between">
            <span className="text-lg font-mono font-black text-blue-400 tracking-wider">
              {asset.id}
            </span>
            <span className={`status-badge text-xs px-3 py-1.5 ${getStatusStyle(asset.status)}`}>
              {asset.status}
            </span>
          </div>

          {/* Name */}
          <h2 className="text-xl font-bold text-white">{asset.name}</h2>

          {/* Details grid */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                <Tag className="w-4 h-4 text-slate-400" />
              </div>
              <div>
                <p className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Kategori / Jenis</p>
                <p className="text-sm text-white font-medium">{asset.category} — {asset.type}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4 text-slate-400" />
              </div>
              <div>
                <p className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Lokasi</p>
                <p className="text-sm text-white font-medium">{asset.location}</p>
              </div>
            </div>

            {asset.noPolisi && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Car className="w-4 h-4 text-slate-400" />
                </div>
                <div>
                  <p className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">No. Polisi</p>
                  <p className="text-sm text-white font-mono font-bold">{asset.noPolisi}</p>
                </div>
              </div>
            )}

            {/* QR Code display */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                <QrCode className="w-4 h-4 text-slate-400" />
              </div>
              <div>
                <p className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">QR Code</p>
                <div className="mt-1 w-20 h-20 bg-white rounded-lg flex items-center justify-center">
                  <div className="w-16 h-16 bg-[#0F172A] rounded grid grid-cols-4 grid-rows-4 gap-0.5 p-1">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <div
                        key={i}
                        className={`rounded-sm ${
                          [0, 1, 3, 4, 5, 7, 8, 11, 12, 13, 15].includes(i)
                            ? 'bg-white'
                            : 'bg-transparent'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-white/5 pt-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                <Calendar className="w-4 h-4 text-slate-400" />
              </div>
              <div>
                <p className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Inspeksi Terakhir</p>
                <p className="text-sm text-white font-medium">{asset.lastInspection.date}</p>
                <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                  <User className="w-3 h-3" />
                  {asset.lastInspection.inspector}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                <Clock className="w-4 h-4 text-blue-400" />
              </div>
              <div>
                <p className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Inspeksi Selanjutnya</p>
                <p className="text-sm text-blue-400 font-semibold">{asset.nextInspectionDue}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5">
          <Link
            href={`/inspection/${asset.id}`}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            <ClipboardCheck className="w-5 h-5" />
            Inspeksi Sekarang
          </Link>
          <Link
            href={`/inspection?asset=${asset.id}`}
            className="btn-outline w-full flex items-center justify-center gap-2"
          >
            <Calendar className="w-5 h-5" />
            Riwayat Inspeksi
          </Link>
          {asset.category === 'Kendaraan' && (
            <Link
              href={`/inventory/${asset.id}/services`}
              className="btn-outline w-full flex items-center justify-center gap-2"
            >
              <Wrench className="w-5 h-5" />
              Riwayat Service
            </Link>
          )}
        </div>

        {/* Recent Inspection History */}
        <div>
          <h3 className="text-base font-bold text-white mb-3">Riwayat Terbaru</h3>
          <div className="space-y-2">
            {asset.recentInspections.map((insp) => (
              <Link
                key={insp.id}
                href={`/inspection/detail/${insp.id}`}
                className="glass-card-hover flex items-center gap-3 p-3.5"
              >
                <div className="flex-shrink-0">
                  {insp.status === 'Normal' ? (
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-amber-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white">{insp.date}</p>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                    <User className="w-3 h-3" />
                    {insp.inspector}
                    <span className="text-slate-700 mx-1">•</span>
                    {insp.itemsChecked} item diperiksa
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className={`status-badge ${getStatusStyle(insp.status)}`}>
                    {insp.status}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-600" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
