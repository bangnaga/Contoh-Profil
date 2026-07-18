import { useState } from 'react';
import { ProfileData } from '../types';
import { Edit2, Save, Mail, Linkedin, Github, Award, BookOpen, GraduationCap, Compass, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProfileSectionProps {
  profile: ProfileData;
  onUpdateProfile: (updated: ProfileData) => void;
}

export default function ProfileSection({ profile, onUpdateProfile }: ProfileSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<ProfileData>({ ...profile });
  const [showCopyNotification, setShowCopyNotification] = useState(false);

  const handleSave = () => {
    onUpdateProfile(formData);
    setIsEditing(false);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setShowCopyNotification(true);
    setTimeout(() => setShowCopyNotification(false), 2000);
  };

  return (
    <section id="profil" className="py-12 sm:py-16 bg-gradient-to-b from-white to-emerald-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Card Container */}
        <div className="relative bg-white border border-emerald-100/80 rounded-3xl p-6 sm:p-10 shadow-xl shadow-emerald-950/5 overflow-hidden">
          
          {/* Accent Glow Background Effects */}
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 rounded-full bg-emerald-100/40 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-80 h-80 rounded-full bg-teal-50/50 blur-3xl pointer-events-none" />

          <div className="relative">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-8 border-b border-emerald-50 pb-6 sm:pb-8">
              <div>
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase tracking-widest mb-3 border border-emerald-100">
                  <GraduationCap className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Kandidat Apoteker</span>
                </span>
                <h1 className="font-sans font-bold text-2xl sm:text-3xl text-slate-800 tracking-tight border-l-4 border-emerald-500 pl-4">
                  Profil Akademis &amp; Profesional
                </h1>
                <p className="text-slate-500 text-sm mt-2 ml-4">
                  Branding personal, kompetensi farmasi klinis, dan publikasi edukasi kesehatan.
                </p>
              </div>

              {!isEditing && (
                <button
                  onClick={() => {
                    setFormData({ ...profile });
                    setIsEditing(true);
                  }}
                  className="flex items-center space-x-2 px-4.5 py-2.5 rounded-xl border border-emerald-100 hover:border-emerald-500 bg-white hover:bg-emerald-50 text-slate-700 hover:text-slate-900 text-xs font-bold transition-all duration-200 cursor-pointer shadow-sm"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Ubah Profil Diri</span>
                </button>
              )}
            </div>

            <AnimatePresence mode="wait">
              {isEditing ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="bg-slate-50/70 border border-slate-200/60 p-6 sm:p-8 rounded-2xl grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Nama Lengkap</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 bg-white text-slate-800 text-sm outline-none transition-all"
                        placeholder="Nama Lengkap & Gelar (misal: Ahmad Fauzi, S.Farm)"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Slogan / Headline</label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 bg-white text-slate-800 text-sm outline-none transition-all"
                        placeholder="Headline / Minat (misal: Pharmacy Student & Health Educator)"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Universitas / Institusi</label>
                      <input
                        type="text"
                        value={formData.university}
                        onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 bg-white text-slate-800 text-sm outline-none transition-all"
                        placeholder="Nama Universitas"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Semester / Tingkatan</label>
                      <input
                        type="text"
                        value={formData.semester}
                        onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 bg-white text-slate-800 text-sm outline-none transition-all"
                        placeholder="Semester"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Biografi Ringkas</label>
                      <textarea
                        rows={4}
                        value={formData.bio}
                        onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 bg-white text-slate-800 text-sm outline-none transition-all resize-none"
                        placeholder="Tuliskan latar belakang, keahlian, minat, atau pesan utama Anda..."
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Email</label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 bg-white text-slate-800 text-sm outline-none transition-all"
                          placeholder="alamat.email@kamu.com"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Custom Photo URL (Opsional)</label>
                        <input
                          type="text"
                          value={formData.avatarUrl || ''}
                          onChange={(e) => setFormData({ ...formData, avatarUrl: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 bg-white text-slate-800 text-sm outline-none transition-all"
                          placeholder="https://images.unsplash.com/..."
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-end space-x-3 pt-2">
                      <button
                        onClick={() => setIsEditing(false)}
                        className="px-4 py-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 text-xs font-bold transition-colors cursor-pointer"
                      >
                        Batal
                      </button>
                      <button
                        onClick={handleSave}
                        className="flex items-center space-x-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-700/10 transition-colors cursor-pointer"
                      >
                        <Save className="w-4 h-4" />
                        <span>Simpan Profil</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start lg:items-stretch">
                  
                  {/* Photo & Presets Column */}
                  <div className="w-full lg:w-1/3 flex flex-col items-center justify-center p-6 bg-slate-50 border border-emerald-100/40 rounded-2xl">
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400 to-teal-400 rounded-2xl blur-md opacity-20 group-hover:opacity-35 transition-opacity" />
                      <div className="relative w-40 h-40 rounded-full bg-white border-4 border-emerald-150 p-1 overflow-hidden">
                        {profile.avatarUrl ? (
                          <img
                            src={profile.avatarUrl}
                            alt={profile.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover rounded-full"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400`;
                            }}
                          />
                        ) : (
                          <img
                            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400"
                            alt="Pharmacy Student"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover rounded-full"
                          />
                        )}
                      </div>
                    </div>

                    <div className="text-center mt-5">
                      <span className="font-mono text-[10px] font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200/40 tracking-wider uppercase">
                        {profile.semester}
                      </span>
                      <p className="text-[10px] text-slate-400 mt-3 font-medium">
                        *Bisa ubah foto lewat opsi 'Ubah Profil'
                      </p>
                    </div>
                  </div>

                  {/* Profile Bio Details Column */}
                  <div className="w-full lg:w-2/3 flex flex-col justify-between">
                    <div>
                      <h2 className="font-sans font-bold text-2xl sm:text-3xl text-slate-800 tracking-tight mb-1">
                        {profile.name}
                      </h2>
                      <p className="font-sans text-emerald-600 font-semibold text-base tracking-wide uppercase mb-4">
                        {profile.title}
                      </p>
                      <div className="flex flex-wrap gap-x-5 gap-y-2 mb-5">
                        <div className="flex items-center space-x-1.5 text-slate-600 text-sm">
                          <GraduationCap className="w-4.5 h-4.5 text-emerald-500" />
                          <span className="font-medium">{profile.university}</span>
                        </div>
                        <div className="flex items-center space-x-1.5 text-slate-600 text-sm">
                          <Compass className="w-4.5 h-4.5 text-emerald-500" />
                          <span className="font-medium">{profile.semester}</span>
                        </div>
                      </div>
                      
                      <div className="bg-slate-50 border-l-4 border-emerald-500 p-4 rounded-r-xl mb-6">
                        <p className="text-slate-600 text-sm leading-relaxed font-normal italic">
                          "{profile.bio}"
                        </p>
                      </div>
                    </div>

                    {/* Social links, Copy Email & Quick Statistics Grid */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-5 border-t border-slate-100">
                      
                      {/* Social Actions */}
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          onClick={copyEmail}
                          className="relative flex items-center space-x-2 px-4.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white text-xs font-bold shadow-md shadow-emerald-700/15 transition-all cursor-pointer"
                        >
                          <Mail className="w-4 h-4" />
                          <span>Hubungi Saya</span>
                          {showCopyNotification && (
                            <span className="absolute -top-10 left-1/2 -translate-x-1/2 flex items-center space-x-1 bg-slate-900 text-white text-[10px] px-2.5 py-1.5 rounded-lg shadow-lg whitespace-nowrap">
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Email disalin!</span>
                            </span>
                          )}
                        </button>

                        <a
                          href={profile.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-center p-2.5 rounded-xl border border-slate-200 hover:bg-slate-150 text-slate-600 hover:text-slate-900 transition-colors"
                          title="Kunjungi LinkedIn"
                        >
                          <Linkedin className="w-4 h-4" />
                        </a>

                        <a
                          href={profile.github}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-center p-2.5 rounded-xl border border-slate-200 hover:bg-slate-150 text-slate-600 hover:text-slate-900 transition-colors"
                          title="Kunjungi GitHub"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      </div>

                      {/* Pharmacy Skill Metrics Badge Group */}
                      <div className="grid grid-cols-3 gap-2.5 w-full sm:w-auto">
                        <div className="bg-slate-50 border border-slate-150 px-3 py-2 rounded-xl text-center">
                          <span className="font-mono text-xs font-bold text-slate-800 block leading-tight">4.0</span>
                          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block mt-0.5">Efikasi</span>
                        </div>
                        <div className="bg-slate-50 border border-slate-150 px-3 py-2 rounded-xl text-center">
                          <span className="font-mono text-xs font-bold text-slate-800 block leading-tight">100%</span>
                          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block mt-0.5">Akurasi</span>
                        </div>
                        <div className="bg-slate-50 border border-slate-150 px-3 py-2 rounded-xl text-center">
                          <span className="font-mono text-xs font-bold text-slate-800 block leading-tight">Klinis</span>
                          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block mt-0.5">Orientasi</span>
                        </div>
                      </div>

                    </div>
                  </div>

                </div>
              )}
            </AnimatePresence>

          </div>
        </div>

        {/* Features Bento Grid Accent Indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          <div className="bg-white border border-emerald-100/50 px-5 py-4 rounded-2xl flex items-center space-x-3.5 shadow-sm hover:shadow-md transition-shadow">
            <div className="p-2 bg-emerald-50 rounded-xl">
              <Award className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-sans font-bold text-sm text-slate-800">Edukasi DAGUSIBU</h3>
              <p className="text-[11px] text-slate-500">Diseminasi cara kelola obat keluarga aman.</p>
            </div>
          </div>

          <div className="bg-white border border-emerald-100/50 px-5 py-4 rounded-2xl flex items-center space-x-3.5 shadow-sm hover:shadow-md transition-shadow">
            <div className="p-2 bg-emerald-50 rounded-xl">
              <BookOpen className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-sans font-bold text-sm text-slate-800">Review Sediaan Obat</h3>
              <p className="text-[11px] text-slate-500">Analisis profil zat aktif, dosis &amp; interaksi.</p>
            </div>
          </div>

          <div className="bg-white border border-emerald-100/50 px-5 py-4 rounded-2xl flex items-center space-x-3.5 shadow-sm hover:shadow-md transition-shadow">
            <div className="p-2 bg-emerald-50 rounded-xl">
              <GraduationCap className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-sans font-bold text-sm text-slate-800">Riset Klinis</h3>
              <p className="text-[11px] text-slate-500">Skrining interaksi obat demi Patient Safety.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
