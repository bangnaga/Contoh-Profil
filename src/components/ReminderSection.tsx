import { useState, useEffect, FormEvent } from 'react';
import { MedicationReminder } from '../types';
import { Bell, BellOff, Check, Trash2, Plus, AlertCircle, Sparkles, HelpCircle, Pill, ClipboardList, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ReminderSectionProps {
  reminders: MedicationReminder[];
  onAddReminder: (newReminder: MedicationReminder) => void;
  onToggleReminder: (id: string) => void;
  onDeleteReminder: (id: string) => void;
}

export default function ReminderSection({ reminders, onAddReminder, onToggleReminder, onDeleteReminder }: ReminderSectionProps) {
  // Form States
  const [drugName, setDrugName] = useState('');
  const [time, setTime] = useState('08:00');
  const [dosage, setDosage] = useState('1 Tablet');
  const [instruction, setInstruction] = useState<'Sebelum Makan' | 'Sesudah Makan' | 'Bersama Makan' | 'Bebas'>('Sesudah Makan');

  // Interactive Live Due Alert
  const [activeAlert, setActiveAlert] = useState<MedicationReminder | null>(null);

  // Check every second if any medication is due at the current minute
  useEffect(() => {
    const checkDueMedications = () => {
      const now = new Date();
      const currentHoursStr = String(now.getHours()).padStart(2, '0');
      const currentMinutesStr = String(now.getMinutes()).padStart(2, '0');
      const currentTimeStr = `${currentHoursStr}:${currentMinutesStr}`;

      // Find an untaken medication that is due right now
      const dueMed = reminders.find(r => r.time === currentTimeStr && !r.isTaken);
      if (dueMed) {
        setActiveAlert(dueMed);
      }
    };

    checkDueMedications();
    const interval = setInterval(checkDueMedications, 10000); // Check every 10 seconds
    return () => clearInterval(interval);
  }, [reminders]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!drugName.trim()) {
      alert('Mohon masukkan nama obat!');
      return;
    }

    const newReminder: MedicationReminder = {
      id: 'rem-' + Date.now(),
      drugName: drugName.trim(),
      time,
      dosage,
      instruction,
      isTaken: false,
    };

    onAddReminder(newReminder);
    setDrugName(''); // Reset name only, keep standard time/dosage/instruction for convenience
  };

  // Sort reminders chronologically by time
  const sortedReminders = [...reminders].sort((a, b) => {
    const [hA, mA] = a.time.split(':').map(Number);
    const [hB, mB] = b.time.split(':').map(Number);
    return hA * 60 + mA - (hB * 60 + mB);
  });

  const totalObat = reminders.length;
  const sudahDiminum = reminders.filter(r => r.isTaken).length;
  const belumDiminum = totalObat - sudahDiminum;

  return (
    <section id="pengingat" className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase tracking-widest mb-3 border border-emerald-100">
            <Bell className="w-3.5 h-3.5 text-emerald-500" />
            <span>Kepatuhan Pasien</span>
          </span>
          <h2 className="font-sans font-bold text-2xl sm:text-3xl text-slate-800 tracking-tight">
            Pengingat Minum Obat (MedTracker)
          </h2>
          <p className="text-slate-500 text-sm mt-2">
            Fitur interaktif sederhana untuk merancang jadwal minum obat harian secara teratur demi memaksimalkan kepatuhan (adherence) terapi farmakologis.
          </p>
        </div>

        {/* Alarm Banner Simulation */}
        <AnimatePresence>
          {activeAlert && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mb-8 overflow-hidden"
            >
              <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-5 py-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg shadow-amber-500/20">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-white/20 rounded-xl">
                    <AlertCircle className="w-6 h-6 text-white animate-pulse" />
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-amber-100 font-mono">WAKTU KONSUMSI OBAT</span>
                    <h4 className="font-sans font-bold text-base leading-tight">
                      Saatnya meminum obat: <span className="underline font-bold">{activeAlert.drugName}</span> ({activeAlert.dosage})
                    </h4>
                    <p className="text-xs text-amber-50 font-medium mt-0.5">
                      Jadwal: {activeAlert.time} WIB - Aturan: {activeAlert.instruction}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  <button
                    onClick={() => {
                      onToggleReminder(activeAlert.id);
                      setActiveAlert(null);
                    }}
                    className="px-4 py-2 bg-white text-amber-700 hover:bg-amber-50 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-sm"
                  >
                    Tandai Diminum ✓
                  </button>
                  <button
                    onClick={() => setActiveAlert(null)}
                    className="p-2 hover:bg-white/10 rounded-xl text-white/80 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bento Board Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Input Form (Column span 5) */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200/60 rounded-3xl p-6 sm:p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2.5 bg-emerald-600 rounded-2xl text-white shadow-md shadow-emerald-700/10">
                <Plus className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-sans font-bold text-base text-slate-800 border-l-4 border-emerald-500 pl-3">Atur Jadwal Baru</h3>
                <p className="text-xs text-slate-400 ml-3 mt-0.5">Buat resep pengingat otomatis harian.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Nama Sediaan / Obat</label>
                <div className="relative">
                  <input
                    type="text"
                    value={drugName}
                    onChange={(e) => setDrugName(e.target.value)}
                    placeholder="Contoh: Metformin 500mg, Asam Mefenamat"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 bg-white text-slate-800 text-sm outline-none transition-all placeholder:text-slate-400"
                    required
                  />
                  <div className="absolute right-3.5 top-3.5 text-slate-400">
                    <Pill className="w-4 h-4" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Jam Pengingat</label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 bg-white text-slate-800 text-sm outline-none font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Takaran / Dosis</label>
                  <select
                    value={dosage}
                    onChange={(e) => setDosage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 bg-white text-slate-800 text-sm outline-none"
                  >
                    <option value="1 Tablet">1 Tablet</option>
                    <option value="0.5 Tablet">1/2 Tablet</option>
                    <option value="2 Tablet">2 Tablet</option>
                    <option value="1 Kapsul">1 Kapsul</option>
                    <option value="1 Sendok Teh (5ml)">1 Sendok Teh (5ml)</option>
                    <option value="1 Sendok Makan (15ml)">1 Sendok Makan (15ml)</option>
                    <option value="3 Tetes">3 Tetes</option>
                    <option value="Oleskan Tipis">Oleskan Tipis</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Aturan Makan</label>
                <div className="grid grid-cols-2 gap-2">
                  {([
                    { val: 'Sesudah Makan', icon: '🍽️' },
                    { val: 'Sebelum Makan', icon: '⏰' },
                    { val: 'Bersama Makan', icon: '🍲' },
                    { val: 'Bebas', icon: '💡' }
                  ] as const).map((item) => (
                    <button
                      key={item.val}
                      type="button"
                      onClick={() => setInstruction(item.val)}
                      className={`flex items-center space-x-1.5 p-2.5 rounded-xl text-xs font-bold border transition-all text-left cursor-pointer ${
                        instruction === item.val
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-sm shrink-0">{item.icon}</span>
                      <span className="truncate">{item.val}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-1.5 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-700/10 transition-colors pt-3.5 cursor-pointer mt-3"
              >
                <Plus className="w-4 h-4" />
                <span>Tambahkan ke MedTracker</span>
              </button>
            </form>

            {/* Educational compliance advice block */}
            <div className="mt-5.5 pt-4.5 border-t border-slate-200 flex items-start space-x-2.5">
              <Info className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <p className="text-[10px] text-slate-500 leading-normal">
                <strong>Konseling Farmasi:</strong> Kepatuhan meminum obat resep dokter di jam yang tepat dan konsisten terbukti mengurangi mortalitas penyakit kronis hingga 50%.
              </p>
            </div>
          </div>

          {/* Right: Reminder Dashboard List (Column span 7) */}
          <div className="lg:col-span-7 flex flex-col h-full">
            
            {/* Live Stats Header Card */}
            <div className="grid grid-cols-3 gap-3.5 mb-6">
              <div className="bg-slate-50 border border-slate-200/50 p-3.5 rounded-2xl text-center shadow-sm">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Total Jadwal</span>
                <span className="font-mono text-xl sm:text-2xl font-bold text-slate-700 block leading-tight">{totalObat}</span>
              </div>
              <div className="bg-slate-50 border border-slate-200/50 p-3.5 rounded-2xl text-center shadow-sm">
                <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest block mb-1">Selesai Minum</span>
                <span className="font-mono text-xl sm:text-2xl font-bold text-emerald-600 block leading-tight">{sudahDiminum}</span>
              </div>
              <div className="bg-slate-50 border border-slate-200/50 p-3.5 rounded-2xl text-center shadow-sm">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Sisa Hari Ini</span>
                <span className="font-mono text-xl sm:text-2xl font-bold text-slate-700 block leading-tight">{belumDiminum}</span>
              </div>
            </div>

            {/* List Body Container */}
            <div className="bg-white border border-emerald-100/40 rounded-3xl p-5 sm:p-6 shadow-sm flex-1">
              <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-1.5">
                  <ClipboardList className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-widest">Antrean Jadwal Hari Ini</span>
                </div>
                <span className="text-[9px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100/30">Urut Waktu</span>
              </div>

              {sortedReminders.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 mb-3.5">
                    <BellOff className="w-5 h-5" />
                  </div>
                  <h4 className="font-sans font-bold text-sm text-slate-800 mb-0.5">Medtracker Kosong</h4>
                  <p className="text-xs text-slate-400 max-w-xs">Jadwal pengingat belum diatur. Masukkan obat pada form di sebelah kiri untuk memulai.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                  <AnimatePresence initial={false}>
                    {sortedReminders.map((reminder) => (
                      <motion.div
                        key={reminder.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, x: -30 }}
                        transition={{ duration: 0.2 }}
                        className={`flex items-center justify-between gap-4 p-4 rounded-2xl border transition-all ${
                          reminder.isTaken
                            ? 'bg-slate-50/75 border-slate-200/50 opacity-75'
                            : 'bg-white border-emerald-100/40 shadow-xs hover:border-emerald-300'
                        }`}
                      >
                        <div className="flex items-center space-x-3.5 min-w-0">
                          {/* Check Button */}
                          <button
                            onClick={() => onToggleReminder(reminder.id)}
                            className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                              reminder.isTaken
                                ? 'bg-emerald-600 border-emerald-600 text-white'
                                : 'border-slate-300 bg-white hover:bg-slate-50 text-transparent hover:text-emerald-600'
                            }`}
                            title={reminder.isTaken ? 'Tandai Belum Diminum' : 'Tandai Sudah Diminum'}
                          >
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </button>

                          <div className="min-w-0">
                            <span className="font-mono text-xs font-bold text-emerald-700 block">
                              {reminder.time} WIB
                            </span>
                            <h4 className={`font-sans font-bold text-sm truncate ${
                              reminder.isTaken ? 'line-through text-slate-400' : 'text-slate-800'
                            }`}>
                              {reminder.drugName}
                            </h4>
                            <div className="flex items-center space-x-2 mt-0.5 flex-wrap gap-y-0.5">
                              <span className="text-[9px] text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-100/30">
                                {reminder.dosage}
                              </span>
                              <span className="text-[10px] text-slate-400 font-medium">
                                • {reminder.instruction}
                              </span>
                              {reminder.isTaken && reminder.takenAt && (
                                <span className="text-[9px] text-emerald-600 font-bold italic flex items-center space-x-0.5">
                                  <Sparkles className="w-2.5 h-2.5 text-emerald-500 inline" />
                                  <span>Diminum {reminder.takenAt}</span>
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center space-x-1 shrink-0">
                          <button
                            onClick={() => onDeleteReminder(reminder.id)}
                            className="p-2 hover:bg-rose-50 text-slate-400 hover:text-rose-500 rounded-xl transition-all cursor-pointer"
                            title="Hapus Jadwal"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
