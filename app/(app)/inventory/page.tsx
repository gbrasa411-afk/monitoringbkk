'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Search,
  Plus,
  Package,
  Truck,
  Zap,
  Wrench as WrenchIcon,
  HardHat,
  ChevronDown,
  ChevronRight,
  MapPin,
  Car,
  Box,
} from 'lucide-react';

// Mock data
const categories = [
  {
    id: 'kendaraan',
    name: 'Kendaraan',
    icon: Truck,
    count: 24,
    assets: [
      { id: 'KD-001', name: 'Dump Truck Hino FM260', location: 'Site A', status: 'Normal', noPolisi: 'B 1234 ABC' },
      { id: 'KD-002', name: 'Pickup Toyota Hilux', location: 'Kantor Pusat', status: 'Normal', noPolisi: 'B 5678 DEF' },
      { id: 'KD-003', name: 'Dump Truck Hino FL235', location: 'Site B', status: 'Perlu Perbaikan', noPolisi: 'B 9012 GHI' },
    ],
  },
  {
    id: 'heavy-equipment',
    name: 'Heavy Equipment',
    icon: HardHat,
    count: 18,
    assets: [
      { id: 'HE-001', name: 'Excavator CAT 320D', location: 'Site A', status: 'Normal' },
      { id: 'HE-002', name: 'Bulldozer Komatsu D85', location: 'Site B', status: 'Rusak Berat' },
      { id: 'HE-005', name: 'Crane Tadano 25T', location: 'Site A', status: 'Perlu Perbaikan' },
    ],
  },
  {
    id: 'genset',
    name: 'Genset & Power',
    icon: Zap,
    count: 12,
    assets: [
      { id: 'GS-001', name: 'Genset Cummins 500KVA', location: 'Site A', status: 'Normal' },
      { id: 'GS-002', name: 'Genset Perkins 250KVA', location: 'Site B', status: 'Normal' },
    ],
  },
  {
    id: 'tools',
    name: 'Peralatan Kerja',
    icon: WrenchIcon,
    count: 45,
    assets: [
      { id: 'PK-001', name: 'Mesin Las Miller', location: 'Workshop', status: 'Normal' },
      { id: 'PK-002', name: 'Kompresor Atlas Copco', location: 'Workshop', status: 'Belum Diinspeksi' },
    ],
  },
];

function getStatusStyle(status: string) {
  switch (status) {
    case 'Normal': return 'status-normal';
    case 'Perlu Perbaikan': return 'status-warning';
    case 'Rusak Berat': return 'status-danger';
    case 'Belum Diinspeksi': return 'status-neutral';
    default: return 'status-neutral';
  }
}

function getCategoryIcon(id: string) {
  switch (id) {
    case 'kendaraan': return Truck;
    case 'heavy-equipment': return HardHat;
    case 'genset': return Zap;
    case 'tools': return WrenchIcon;
    default: return Package;
  }
}

export default function InventoryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(categories.map((c) => c.id))
  );

  const toggleCategory = (id: string) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const filteredCategories = categories
    .filter((cat) => !activeFilter || cat.id === activeFilter)
    .map((cat) => ({
      ...cat,
      assets: cat.assets.filter(
        (asset) =>
          !searchQuery ||
          asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          asset.id.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter((cat) => cat.assets.length > 0 || !searchQuery);

  return (
    <div className="px-5 py-4 space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-500" />
        <input
          type="search"
          placeholder="Cari aset berdasarkan nama atau ID..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="input-field pl-11 text-sm"
        />
      </div>

      {/* Filter Chips */}
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-hide">
        <button
          onClick={() => setActiveFilter(null)}
          className={`flex-shrink-0 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all active:scale-95 ${
            !activeFilter
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
              : 'bg-white/5 text-slate-400 border border-white/10'
          }`}
        >
          Semua
        </button>
        {categories.map((cat) => {
          const Icon = getCategoryIcon(cat.id);
          return (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(activeFilter === cat.id ? null : cat.id)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all active:scale-95 ${
                activeFilter === cat.id
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                  : 'bg-white/5 text-slate-400 border border-white/10'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Category Accordion Sections */}
      <div className="space-y-3">
        {filteredCategories.map((cat) => {
          const Icon = getCategoryIcon(cat.id);
          const isExpanded = expandedCategories.has(cat.id);

          return (
            <div key={cat.id} className="glass-card overflow-hidden">
              {/* Category Header */}
              <button
                onClick={() => toggleCategory(cat.id)}
                className="w-full flex items-center gap-3 p-4 hover:bg-white/[0.03] transition-colors active:scale-[0.99]"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-500/15 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4.5 h-4.5 text-blue-400" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-sm font-bold text-white">{cat.name}</h3>
                  <p className="text-[11px] text-slate-500">{cat.count} unit</p>
                </div>
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-slate-500 transition-transform" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-slate-500 transition-transform" />
                )}
              </button>

              {/* Asset List */}
              {isExpanded && (
                <div className="border-t border-white/5">
                  {cat.assets.map((asset, idx) => (
                    <Link
                      key={asset.id}
                      href={`/inventory/${asset.id}`}
                      className={`flex items-center gap-3 px-4 py-3 hover:bg-white/[0.03] active:bg-white/[0.05] transition-all ${
                        idx > 0 ? 'border-t border-white/[0.04]' : ''
                      }`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                        {cat.id === 'kendaraan' ? (
                          <Car className="w-4 h-4 text-slate-400" />
                        ) : (
                          <Box className="w-4 h-4 text-slate-400" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-white truncate">
                          {asset.name}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[11px] text-slate-500 font-mono">{asset.id}</span>
                          <span className="text-slate-700">•</span>
                          <span className="flex items-center gap-0.5 text-[11px] text-slate-500">
                            <MapPin className="w-2.5 h-2.5" />
                            {asset.location}
                          </span>
                        </div>
                      </div>
                      <span className={`status-badge flex-shrink-0 ${getStatusStyle(asset.status)}`}>
                        {asset.status}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {/* Empty state */}
        {filteredCategories.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
              <Package className="w-8 h-8 text-slate-600" />
            </div>
            <h3 className="text-base font-bold text-slate-400 mb-1">
              Tidak Ada Hasil
            </h3>
            <p className="text-sm text-slate-600">
              Coba ubah kata kunci pencarian Anda
            </p>
          </div>
        )}
      </div>

      {/* FAB - Add Asset */}
      <Link
        href="/inventory/add"
        className="fixed bottom-24 right-5 z-40 w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center
                   shadow-xl shadow-blue-600/30 active:scale-90 transition-all duration-200 hover:bg-blue-500
                   animate-pulse-glow"
      >
        <Plus className="w-6 h-6 text-white" />
      </Link>
    </div>
  );
}
