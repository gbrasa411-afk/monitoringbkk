'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Search,
  Filter,
  ClipboardCheck,
  User,
  Calendar,
  ChevronRight,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Clock,
} from 'lucide-react';

// Mock data
const inspections = [
  {
    id: '1',
    assetName: 'Excavator CAT 320D',
    assetId: 'HE-001',
    inspector: 'Ahmad Fauzi',
    date: '2026-05-27T10:30:00',
    status: 'Normal',
    itemsChecked: 15,
    itemsFailed: 0,
  },
  {
    id: '2',
    assetName: 'Dump Truck Hino FM260',
    assetId: 'KD-003',
    inspector: 'Budi Santoso',
    date: '2026-05-27T09:15:00',
    status: 'Perlu Perbaikan',
    itemsChecked: 12,
    itemsFailed: 2,
  },
  {
    id: '3',
    assetName: 'Genset Cummins 500KVA',
    assetId: 'GS-002',
    inspector: 'Ahmad Fauzi',
    date: '2026-05-26T16:45:00',
    status: 'Normal',
    itemsChecked: 10,
    itemsFailed: 0,
  },
  {
    id: '4',
    assetName: 'Crane Tadano 25T',
    assetId: 'HE-005',
    inspector: 'Dewi Sari',
    date: '2026-05-26T14:20:00',
    status: 'Rusak Berat',
    itemsChecked: 15,
    itemsFailed: 5,
  },
  {
    id: '5',
    assetName: 'Forklift Toyota 3T',
    assetId: 'HE-008',
    inspector: 'Budi Santoso',
    date: '2026-05-25T11:00:00',
    status: 'Normal',
    itemsChecked: 12,
    itemsFailed: 0,
  },
  {
    id: '6',
    assetName: 'Kompresor Atlas Copco',
    assetId: 'PK-002',
    inspector: 'Ahmad Fauzi',
    date: '2026-05-25T09:30:00',
    status: 'Normal',
    itemsChecked: 8,
    itemsFailed: 0,
  },
];

function getStatusStyle(status: string) {
  switch (status) {
    case 'Normal': return 'status-normal';
    case 'Perlu Perbaikan': return 'status-warning';
    case 'Rusak Berat': return 'status-danger';
    default: return 'status-neutral';
  }
}

function getStatusIcon(status: string) {
  switch (status) {
    case 'Normal': return <CheckCircle className="w-5 h-5 text-green-400" />;
    case 'Perlu Perbaikan': return <AlertTriangle className="w-5 h-5 text-amber-400" />;
    case 'Rusak Berat': return <XCircle className="w-5 h-5 text-red-400" />;
    default: return <Clock className="w-5 h-5 text-slate-400" />;
  }
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

const statusFilters = ['Semua', 'Normal', 'Perlu Perbaikan', 'Rusak Berat'];

export default function InspectionPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');

  const filtered = inspections.filter((insp) => {
    const matchesSearch =
      !searchQuery ||
      insp.assetName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      insp.assetId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'Semua' || insp.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="px-5 py-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-white">Riwayat Inspeksi</h2>
          <p className="text-xs text-slate-500">{filtered.length} laporan ditemukan</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          type="search"
          placeholder="Cari berdasarkan nama atau ID aset..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="input-field pl-11 text-sm"
        />
      </div>

      {/* Status filters */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {statusFilters.map((filter) => (
          <button
            key={filter}
            onClick={() => setStatusFilter(filter)}
            className={`flex-shrink-0 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all active:scale-95 ${
              statusFilter === filter
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                : 'bg-white/5 text-slate-400 border border-white/10'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Inspection List */}
      <div className="space-y-2.5">
        {filtered.map((insp) => (
          <Link
            key={insp.id}
            href={`/inspection/detail/${insp.id}`}
            className="glass-card-hover flex items-start gap-3.5 p-4"
          >
            {/* Status icon */}
            <div className="flex-shrink-0 mt-0.5">
              {getStatusIcon(insp.status)}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate">{insp.assetName}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[11px] text-slate-500 font-mono">{insp.assetId}</span>
              </div>
              <div className="flex items-center gap-3 mt-2 text-[11px] text-slate-500">
                <span className="flex items-center gap-1">
                  <User className="w-3 h-3" />
                  {insp.inspector}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {formatDate(insp.date)}
                </span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <span className={`status-badge ${getStatusStyle(insp.status)}`}>
                  {insp.status}
                </span>
                <span className="text-[10px] text-slate-600">
                  {insp.itemsChecked} item • {insp.itemsFailed} rusak
                </span>
              </div>
            </div>

            <ChevronRight className="w-4 h-4 text-slate-600 flex-shrink-0 mt-1" />
          </Link>
        ))}

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
              <ClipboardCheck className="w-8 h-8 text-slate-600" />
            </div>
            <h3 className="text-base font-bold text-slate-400 mb-1">
              Belum Ada Inspeksi
            </h3>
            <p className="text-sm text-slate-600">
              Mulai inspeksi pertama Anda
            </p>
            <Link
              href="/inspection/scan"
              className="btn-primary mt-4 text-sm"
            >
              Mulai Inspeksi
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
