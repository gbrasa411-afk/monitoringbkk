'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { ArrowLeft, ArrowRight, Check, MapPin, Car, Wrench, ClipboardCheck, Camera, Send, CheckCircle2, Loader2 } from 'lucide-react';
import ChecklistItem from '@/components/inspection/checklist-item';
import SignaturePad from '@/components/inspection/signature-pad';
import PhotoCapture from '@/components/inspection/photo-capture';
import { getAssetById } from '@/actions/assets';
import { getChecklistForAsset, saveInspection } from '@/actions/inspections';

interface AssetData {
  id: string;
  name: string;
  categoryName: string | null;
  assetTypeName: string | null;
  location: string | null;
  plateNumber: string | null;
  lastStatus: string;
}

interface ChecklistResult {
  label: string;
  category: string;
  status: 'baik' | 'rusak' | 'na';
  notes?: string;
}

const STEP_LABELS = ['Info', 'Checklist', 'Service', 'Bukti', 'Review'];

export default function InspectionWizardPage({ params }: { params: Promise<{ assetId: string }> }) {
  const router = useRouter();
  const { data: session } = useSession();
  const [assetId, setAssetId] = useState('');
  const [step, setStep] = useState(0);
  const [asset, setAsset] = useState<AssetData | null>(null);
  const [checklistTemplate, setChecklistTemplate] = useState<{ label: string; category: string }[]>([]);
  const [results, setResults] = useState<ChecklistResult[]>([]);
  const [notes, setNotes] = useState('');
  const [photo, setPhoto] = useState('');
  const [signature, setSignature] = useState('');
  const [nextDate, setNextDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [isVehicle, setIsVehicle] = useState(false);

  // Service data
  const [serviceDate, setServiceDate] = useState('');
  const [serviceType, setServiceType] = useState('');
  const [serviceDesc, setServiceDesc] = useState('');
  const [serviceParts, setServiceParts] = useState('');
  const [serviceCost, setServiceCost] = useState('');
  const [serviceWorkshop, setServiceWorkshop] = useState('');
  const [serviceMileage, setServiceMileage] = useState('');
  const [nextServiceDate, setNextServiceDate] = useState('');
  const [nextServiceType, setNextServiceType] = useState('');

  useEffect(() => {
    params.then(async (p) => {
      setAssetId(p.assetId);
      const [assetData, checklist] = await Promise.all([getAssetById(p.assetId), getChecklistForAsset(p.assetId)]);
      if (assetData) {
        setAsset(assetData);
        setIsVehicle(assetData.categoryName === 'Kendaraan');
      }
      setChecklistTemplate(checklist);
      setResults(checklist.map((c) => ({ label: c.label, category: c.category, status: 'baik' as const })));
      setLoading(false);
    });
  }, [params]);

  const actualSteps = isVehicle ? STEP_LABELS : STEP_LABELS.filter((s) => s !== 'Service');
  const totalSteps = actualSteps.length;

  const handleChecklistChange = (index: number, status: 'baik' | 'rusak' | 'na', itemNotes?: string) => {
    setResults((prev) => prev.map((r, i) => (i === index ? { ...r, status, notes: itemNotes } : r)));
  };

  const canProceed = () => {
    if (step === 0) return !!asset;
    if (step === 1) return results.every((r) => r.status);
    if (isVehicle && step === 2) return true;
    const evidenceStep = isVehicle ? 3 : 2;
    if (step === evidenceStep) return !!photo && !!signature;
    return true;
  };

  const calcStatus = () => {
    const rusak = results.filter((r) => r.status === 'rusak').length;
    const critical = results.filter((r) => r.status === 'rusak' && ['Mesin', 'Rem', 'Kelistrikan', 'Keamanan'].some((c) => r.category.includes(c))).length;
    if (critical >= 2 || rusak >= 5) return 'Rusak Berat';
    if (rusak > 0) return 'Perlu Perbaikan';
    return 'Normal';
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    const result = await saveInspection({
      assetId,
      checklistResults: results,
      notes,
      photoBase64: photo,
      signatureBase64: signature,
      nextInspectionDate: nextDate,
      serviceData: isVehicle && serviceDate ? {
        serviceDate, serviceType, description: serviceDesc, partsReplaced: serviceParts,
        cost: serviceCost ? Number(serviceCost) : undefined, workshopName: serviceWorkshop,
        mileage: serviceMileage ? Number(serviceMileage) : undefined, nextServiceDate, nextServiceType,
      } : undefined,
    });
    setSubmitting(false);
    if (result.success) {
      setSuccess(true);
      setTimeout(() => router.push('/dashboard'), 2000);
    } else {
      alert(result.error);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <Loader2 className="w-10 h-10 text-blue-500 animate-spin mx-auto mb-4" />
        <p className="text-slate-400 font-bold text-sm">Memuat data aset...</p>
      </div>
    </div>
  );

  if (success) return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="text-center animate-fade-in-up">
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-400" />
        </div>
        <h2 className="text-2xl font-black text-white mb-2">Inspeksi Berhasil!</h2>
        <p className="text-slate-400 font-medium">Laporan inspeksi telah disimpan</p>
        <div className={`mt-4 inline-block px-4 py-2 rounded-xl font-bold text-sm ${
          calcStatus() === 'Normal' ? 'bg-green-500/20 text-green-400' :
          calcStatus() === 'Perlu Perbaikan' ? 'bg-amber-500/20 text-amber-400' :
          'bg-red-500/20 text-red-400'
        }`}>{calcStatus()}</div>
      </div>
    </div>
  );

  const baikCount = results.filter((r) => r.status === 'baik').length;
  const rusakCount = results.filter((r) => r.status === 'rusak').length;
  const naCount = results.filter((r) => r.status === 'na').length;

  return (
    <div className="min-h-screen flex flex-col bg-[#0F172A]">
      {/* Header */}
      <header className="px-4 pt-4 pb-3 flex items-center gap-3 shrink-0">
        <button onClick={() => step > 0 ? setStep(step - 1) : router.back()} className="p-2.5 rounded-xl bg-white/5 text-slate-400 hover:text-white transition-all active:scale-95">
          <ArrowLeft size={20} />
        </button>
        <div className="flex-1">
          <h1 className="text-base font-black text-white">Inspeksi Aset</h1>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{asset?.id} • {actualSteps[step]}</p>
        </div>
        <span className="text-xs font-bold text-blue-400 bg-blue-400/10 px-3 py-1.5 rounded-lg">{step + 1}/{totalSteps}</span>
      </header>

      {/* Progress Bar */}
      <div className="px-4 pb-4">
        <div className="flex gap-1.5">
          {actualSteps.map((_, i) => (
            <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${i <= step ? 'bg-blue-500' : 'bg-white/10'}`} />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-32">
        {/* STEP 0: Asset Info */}
        {step === 0 && asset && (
          <div className="space-y-4 animate-fade-in-up">
            <div className="bg-gradient-to-br from-blue-600/20 to-violet-600/20 border border-blue-500/20 rounded-2xl p-5">
              <p className="text-2xl font-black text-white tracking-tight">{asset.id}</p>
              <p className="text-sm font-bold text-blue-400 mt-1">{asset.name}</p>
            </div>
            <div className="glass-card p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center"><ClipboardCheck size={20} className="text-blue-400" /></div>
                <div><p className="text-[10px] text-slate-500 font-bold uppercase">Kategori / Jenis</p><p className="text-sm font-bold text-white">{asset.categoryName} • {asset.assetTypeName}</p></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center"><MapPin size={20} className="text-green-400" /></div>
                <div><p className="text-[10px] text-slate-500 font-bold uppercase">Lokasi</p><p className="text-sm font-bold text-white">{asset.location}</p></div>
              </div>
              {asset.plateNumber && (
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center"><Car size={20} className="text-amber-400" /></div>
                  <div><p className="text-[10px] text-slate-500 font-bold uppercase">No. Polisi</p><p className="text-sm font-bold text-white">{asset.plateNumber}</p></div>
                </div>
              )}
            </div>
            <div className="glass-card p-4">
              <p className="text-[10px] text-slate-500 font-bold uppercase mb-2">Petugas Inspeksi</p>
              <p className="text-base font-black text-white">{session?.user?.fullName}</p>
              <p className="text-xs text-slate-500 mt-1">{new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
          </div>
        )}

        {/* STEP 1: Checklist */}
        {step === 1 && (
          <div className="space-y-3">
            <div className="glass-card p-3 flex items-center justify-between sticky top-0 z-10 backdrop-blur-2xl">
              <p className="text-xs font-bold text-slate-400">Checklist Inspeksi</p>
              <div className="flex gap-2 text-[10px] font-bold">
                <span className="text-green-400">{baikCount} Baik</span>
                <span className="text-red-400">{rusakCount} Rusak</span>
                <span className="text-slate-500">{naCount} N/A</span>
              </div>
            </div>
            {checklistTemplate.map((item, i) => (
              <ChecklistItem key={i} label={item.label} category={item.category} index={i} value={results[i]} onChange={handleChecklistChange} />
            ))}
            <div className="glass-card p-4 mt-4">
              <label className="text-sm font-bold text-slate-300 block mb-2">Catatan Tambahan</label>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="input-field text-sm" rows={3} placeholder="Catatan tambahan (opsional)..." />
            </div>
          </div>
        )}

        {/* STEP 2 (vehicles): Service Data */}
        {isVehicle && step === 2 && (
          <div className="space-y-4 animate-fade-in-up">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center"><Wrench size={20} className="text-violet-400" /></div>
              <h3 className="text-base font-black text-white">Rekam Service Bengkel</h3>
            </div>
            <div className="glass-card p-4 space-y-4">
              <div><label className="text-[10px] font-bold text-slate-500 uppercase">Tanggal Service Terakhir</label><input type="date" value={serviceDate} onChange={(e) => setServiceDate(e.target.value)} className="input-field mt-1" /></div>
              <div><label className="text-[10px] font-bold text-slate-500 uppercase">Jenis Service</label>
                <select value={serviceType} onChange={(e) => setServiceType(e.target.value)} className="input-field mt-1">
                  <option value="">-- Pilih --</option>
                  <option value="Ganti Oli">Ganti Oli / Service Ringan</option>
                  <option value="Ganti Ban">Ganti Ban</option>
                  <option value="Service Berat">Service Berat / Turun Mesin</option>
                  <option value="Body Repair">Body Repair</option>
                  <option value="Service Rutin">Service Rutin</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>
              {serviceType === 'Service Berat' && (<div><label className="text-[10px] font-bold text-slate-500 uppercase">Detail Pekerjaan</label><textarea value={serviceDesc} onChange={(e) => setServiceDesc(e.target.value)} className="input-field mt-1" rows={2} placeholder="Komponen yang dikerjakan..." /></div>)}
              <div><label className="text-[10px] font-bold text-slate-500 uppercase">Barang yang Diganti</label><textarea value={serviceParts} onChange={(e) => setServiceParts(e.target.value)} className="input-field mt-1" rows={2} placeholder="Oli, filter, kampas rem, dll..." /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-[10px] font-bold text-slate-500 uppercase">Biaya (Rp)</label><input type="number" value={serviceCost} onChange={(e) => setServiceCost(e.target.value)} className="input-field mt-1" placeholder="0" /></div>
                <div><label className="text-[10px] font-bold text-slate-500 uppercase">KM Kendaraan</label><input type="number" value={serviceMileage} onChange={(e) => setServiceMileage(e.target.value)} className="input-field mt-1" placeholder="0" /></div>
              </div>
              <div><label className="text-[10px] font-bold text-slate-500 uppercase">Nama Bengkel</label><input type="text" value={serviceWorkshop} onChange={(e) => setServiceWorkshop(e.target.value)} className="input-field mt-1" placeholder="Bengkel ABC" /></div>
              <div><label className="text-[10px] font-bold text-slate-500 uppercase">Jadwal Service Selanjutnya</label><input type="date" value={nextServiceDate} onChange={(e) => setNextServiceDate(e.target.value)} className="input-field mt-1" /></div>
              <div><label className="text-[10px] font-bold text-slate-500 uppercase">Jenis Service Selanjutnya</label><input type="text" value={nextServiceType} onChange={(e) => setNextServiceType(e.target.value)} className="input-field mt-1" placeholder="Ganti Oli" /></div>
            </div>
          </div>
        )}

        {/* Evidence Step */}
        {step === (isVehicle ? 3 : 2) && (
          <div className="space-y-6 animate-fade-in-up">
            <PhotoCapture onPhotoChange={setPhoto} value={photo} />
            <SignaturePad onSignatureChange={setSignature} value={signature} />
          </div>
        )}

        {/* Review Step */}
        {step === (isVehicle ? 4 : 3) && (
          <div className="space-y-4 animate-fade-in-up">
            <h3 className="text-base font-black text-white mb-3">Ringkasan Inspeksi</h3>
            <div className={`glass-card p-4 text-center ${calcStatus() === 'Normal' ? 'border-green-500/30' : calcStatus() === 'Perlu Perbaikan' ? 'border-amber-500/30' : 'border-red-500/30'}`}>
              <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">Status Hasil Inspeksi</p>
              <p className={`text-xl font-black ${calcStatus() === 'Normal' ? 'text-green-400' : calcStatus() === 'Perlu Perbaikan' ? 'text-amber-400' : 'text-red-400'}`}>{calcStatus()}</p>
              <div className="flex justify-center gap-4 mt-3 text-xs font-bold">
                <span className="text-green-400">✓ {baikCount} Baik</span>
                <span className="text-red-400">✗ {rusakCount} Rusak</span>
                <span className="text-slate-500">— {naCount} N/A</span>
              </div>
            </div>
            <div className="glass-card p-4 space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-slate-500">Aset</span><span className="font-bold text-white">{asset?.name}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">ID</span><span className="font-bold text-white font-mono">{asset?.id}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Petugas</span><span className="font-bold text-white">{session?.user?.fullName}</span></div>
              {asset?.plateNumber && <div className="flex justify-between"><span className="text-slate-500">No. Polisi</span><span className="font-bold text-white">{asset.plateNumber}</span></div>}
            </div>
            {photo && <div className="glass-card p-1 overflow-hidden"><img src={photo} alt="Foto" className="w-full h-32 object-cover rounded-xl" /></div>}
            {signature && <div className="glass-card p-3"><p className="text-[10px] font-bold text-slate-500 mb-2">Tanda Tangan</p><img src={signature} alt="TTD" className="h-16 mx-auto" /></div>}
            <div className="glass-card p-4">
              <label className="text-sm font-bold text-slate-300 block mb-2">Jadwal Inspeksi Selanjutnya</label>
              <input type="date" value={nextDate} onChange={(e) => setNextDate(e.target.value)} className="input-field" />
            </div>
          </div>
        )}
      </div>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#0F172A] via-[#0F172A] to-transparent pt-10 z-20">
        <div className="max-w-lg mx-auto">
          {step === totalSteps - 1 ? (
            <button onClick={handleSubmit} disabled={submitting} className="w-full btn-primary flex items-center justify-center gap-2 py-4 text-base disabled:opacity-50">
              {submitting ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
              {submitting ? 'Menyimpan...' : 'SUBMIT LAPORAN'}
            </button>
          ) : (
            <button onClick={() => setStep(step + 1)} disabled={!canProceed()} className="w-full btn-primary flex items-center justify-center gap-2 py-4 disabled:opacity-30 disabled:cursor-not-allowed">
              Lanjutkan <ArrowRight size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
