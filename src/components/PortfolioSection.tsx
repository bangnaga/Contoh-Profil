import { useState, FormEvent } from 'react';
import { PortfolioItem } from '../types';
import { BookOpen, Calendar, ChevronRight, Filter, Plus, Tag, X, FileText, CheckCircle2, User, Pill } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PortfolioSectionProps {
  portfolioItems: PortfolioItem[];
  onAddItem: (newItem: PortfolioItem) => void;
  authorName: string;
}

export default function PortfolioSection({ portfolioItems, onAddItem, authorName }: PortfolioSectionProps) {
  const [filter, setFilter] = useState<'Semua' | 'Review Obat' | 'Artikel Kesehatan'>('Semua');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  // New Item Form State
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'Review Obat' | 'Artikel Kesehatan'>('Review Obat');
  const [newDrugName, setNewDrugName] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newTagsStr, setNewTagsStr] = useState('');

  const filteredItems = portfolioItems.filter(item => {
    if (filter === 'Semua') return true;
    return item.category === filter;
  });

  const handleSubmitNewItem = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSummary.trim() || !newContent.trim()) {
      alert('Mohon lengkapi judul, ringkasan, dan konten tulisan Anda.');
      return;
    }

    const tags = newTagsStr
      ? newTagsStr.split(',').map(t => t.trim()).filter(Boolean)
      : [newCategory, 'Farmasi'];

    const newItem: PortfolioItem = {
      id: 'custom-' + Date.now(),
      title: newTitle,
      category: newCategory,
      drugName: newCategory === 'Review Obat' ? newDrugName : undefined,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      summary: newSummary,
      content: newContent,
      tags: tags,
      author: authorName,
    };

    onAddItem(newItem);

    // Reset Form
    setNewTitle('');
    setNewDrugName('');
    setNewSummary('');
    setNewContent('');
    setNewTagsStr('');
    setIsAddingNew(false);
  };

  return (
    <section id="portofolio" className="py-12 sm:py-16 bg-slate-50/50 border-y border-emerald-100/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono text-[10px] font-bold text-emerald-600 tracking-widest uppercase block mb-2">
              Dokumentasi Karya
            </span>
            <h2 className="font-sans font-bold text-2xl sm:text-3xl text-slate-800 tracking-tight border-l-4 border-emerald-500 pl-4">
              Portofolio Edukasi &amp; Ulasan Obat
            </h2>
            <p className="text-slate-500 text-sm mt-2 ml-4 max-w-2xl">
              Ulasan kritis farmakologi sediaan obat komersial serta kompilasi artikel edukasi kesehatan populer bagi masyarakat umum.
            </p>
          </div>

          <button
            onClick={() => setIsAddingNew(true)}
            className="flex items-center space-x-1.5 px-4.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-700/10 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Tulis Karya Baru</span>
          </button>
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-4 mb-6 border-b border-slate-200/40 scrollbar-none">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center space-x-1 pr-2 border-r border-slate-200 mr-2 shrink-0">
            <Filter className="w-3.5 h-3.5" />
            <span>Kategori:</span>
          </span>
          {(['Semua', 'Review Obat', 'Artikel Kesehatan'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer border ${
                filter === cat
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm shadow-emerald-600/10'
                  : 'bg-white text-slate-600 hover:bg-slate-50 border-slate-200'
              }`}
            >
              {cat === 'Review Obat' ? '💊 Review Obat' : cat === 'Artikel Kesehatan' ? '📄 Artikel Kesehatan' : '📚 Semua Karya'}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-white border border-slate-200/50 rounded-2xl p-12 text-center max-w-md mx-auto shadow-sm">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-800 font-bold mb-1">Belum Ada Karya</p>
            <p className="text-slate-500 text-xs">Tidak ada dokumen di bawah kategori ini. Silakan tulis karya baru!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="group flex flex-col justify-between bg-white border border-emerald-100/40 hover:border-emerald-500 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden"
              >
                {/* Visual Category Label */}
                <div className="absolute top-0 right-0 w-2 h-full bg-slate-100 group-hover:bg-emerald-500/20 transition-colors" />

                <div>
                  <div className="flex items-center justify-between gap-4 mb-3.5">
                    <span className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest ${
                      item.category === 'Review Obat'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-100/40'
                        : 'bg-teal-50 text-teal-700 border border-teal-100/40'
                    }`}>
                      {item.category === 'Review Obat' ? (
                        <>
                          <Pill className="w-3 h-3" />
                          <span>Review Obat</span>
                        </>
                      ) : (
                        <>
                          <FileText className="w-3 h-3" />
                          <span>Artikel Kesehatan</span>
                        </>
                      )}
                    </span>

                    <span className="text-[10px] text-slate-400 font-bold flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{item.date}</span>
                    </span>
                  </div>

                  <h3 className="font-sans font-bold text-base sm:text-lg text-slate-800 group-hover:text-emerald-700 line-clamp-2 leading-snug mb-2 transition-colors">
                    {item.title}
                  </h3>

                  {item.drugName && (
                    <div className="text-xs text-slate-600 font-medium mb-3 flex items-center space-x-1.5">
                      <span className="text-emerald-700 font-mono text-[9px] font-bold uppercase border border-emerald-100 px-1.5 py-0.5 rounded bg-emerald-50">Zat Aktif:</span>
                      <span className="font-semibold">{item.drugName}</span>
                    </div>
                  )}

                  <p className="text-slate-500 text-sm line-clamp-3 mb-5 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-100">
                  <div className="flex flex-wrap gap-1.5 max-w-[70%]">
                    {item.tags.slice(0, 3).map((tag, i) => (
                      <span key={i} className="inline-flex items-center space-x-0.5 px-2.5 py-0.5 rounded-full bg-slate-100 text-[10px] text-slate-500 font-bold border border-slate-200/50">
                        <Tag className="w-2.5 h-2.5 text-slate-400" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedItem(item)}
                    className="flex items-center space-x-1 text-xs font-bold text-emerald-600 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-all cursor-pointer shrink-0"
                  >
                    <span>Baca</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Modal: Write New Item */}
        <AnimatePresence>
          {isAddingNew && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
                onClick={() => setIsAddingNew(false)}
              />
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                  <div>
                    <h3 className="font-sans font-bold text-xl text-slate-800 border-l-4 border-emerald-500 pl-4">Tulis Publikasi Farmasi Baru</h3>
                    <p className="text-xs text-slate-400 ml-4 mt-1">Dokumentasikan ulasan obat atau studi ilmiah klinis Anda.</p>
                  </div>
                  <button
                    onClick={() => setIsAddingNew(false)}
                    className="p-1.5 rounded-xl text-slate-500 hover:bg-slate-100 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSubmitNewItem} className="space-y-4.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Kategori Karya</label>
                      <select
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value as 'Review Obat' | 'Artikel Kesehatan')}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 bg-white text-slate-800 text-sm outline-none transition-all"
                      >
                        <option value="Review Obat">Review Obat (Analisis Zat Aktif)</option>
                        <option value="Artikel Kesehatan">Artikel Kesehatan (Edukasi Publik)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                        {newCategory === 'Review Obat' ? 'Nama Sediaan / Zat Aktif' : 'Topik Utama (Opsional)'}
                      </label>
                      <input
                        type="text"
                        value={newDrugName}
                        onChange={(e) => setNewDrugName(e.target.value)}
                        placeholder={newCategory === 'Review Obat' ? 'Contoh: Paracetamol, Captopril' : 'Contoh: Edukasi DAGUSIBU'}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 bg-white text-slate-800 text-sm outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Judul Karya / Artikel</label>
                    <input
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="Masukkan judul ulasan komparatif atau artikel edukasi..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 bg-white text-slate-800 text-sm outline-none transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Ringkasan Singkat (Abstrak)</label>
                    <textarea
                      rows={2}
                      value={newSummary}
                      onChange={(e) => setNewSummary(e.target.value)}
                      placeholder="Tuliskan 1-3 kalimat ringkasan tentang apa yang dibahas dalam karya ini..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 bg-white text-slate-800 text-sm outline-none transition-all resize-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Konten / Teks Utama Karya</label>
                    <textarea
                      rows={6}
                      value={newContent}
                      onChange={(e) => setNewContent(e.target.value)}
                      placeholder="Gunakan format paragraf atau baris baru untuk menuliskan ulasan klinis, klasifikasi, studi interaksi, atau kesimpulan Anda secara mendetail..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 bg-white text-slate-800 text-sm outline-none transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Tags / Label (Pisahkan dengan koma)</label>
                    <input
                      type="text"
                      value={newTagsStr}
                      onChange={(e) => setNewTagsStr(e.target.value)}
                      placeholder="Contoh: Farmakologi, Pediatri, Toksikologi"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 bg-white text-slate-800 text-sm outline-none transition-all"
                    />
                  </div>

                  <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setIsAddingNew(false)}
                      className="px-4 py-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 text-xs font-bold cursor-pointer"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="flex items-center space-x-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-700/10 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Publikasikan Karya</span>
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Modal: Detailed Article Reader */}
        <AnimatePresence>
          {selectedItem && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
                onClick={() => setSelectedItem(null)}
              />
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative bg-white w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-100"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-5 right-5 p-1.5 rounded-xl text-slate-500 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Article Header */}
                <div className="mb-6 pb-5 border-b border-slate-100 pr-10">
                  <div className="flex items-center space-x-2.5 mb-3">
                    <span className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest ${
                      selectedItem.category === 'Review Obat'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-100/40'
                        : 'bg-teal-50 text-teal-700 border border-teal-100/40'
                    }`}>
                      {selectedItem.category}
                    </span>
                    <span className="text-xs text-slate-400 font-bold">{selectedItem.date}</span>
                  </div>

                  <h3 className="font-sans font-bold text-xl sm:text-2xl text-slate-800 leading-tight border-l-4 border-emerald-500 pl-4">
                    {selectedItem.title}
                  </h3>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-4 text-xs text-slate-500 font-medium ml-4">
                    <span className="flex items-center space-x-1">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      <span>Oleh: {selectedItem.author}</span>
                    </span>
                    {selectedItem.drugName && (
                      <span className="flex items-center space-x-1 font-semibold">
                        <span className="text-emerald-700 font-mono text-[9px] uppercase border border-emerald-100 px-1.5 py-0.2 rounded bg-emerald-50 mr-1 font-bold">Zat Aktif:</span>
                        <span className="text-slate-700">{selectedItem.drugName}</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Article Body Content */}
                <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed text-sm sm:text-base space-y-4 ml-4">
                  {selectedItem.content.split('\n\n').map((paragraph, i) => {
                    // Quick custom layout parsing for subheadings and lists to avoid rich text failures
                    if (paragraph.startsWith('### ')) {
                      return <h4 key={i} className="font-sans font-bold text-base text-slate-800 pt-3 border-l-2 border-emerald-500 pl-2">{paragraph.replace('### ', '')}</h4>;
                    }
                    if (paragraph.startsWith('1. ') || paragraph.startsWith('- ')) {
                      const lines = paragraph.split('\n');
                      return (
                        <ul key={i} className="list-disc pl-5 space-y-1 text-slate-600">
                          {lines.map((line, li) => (
                            <li key={li}>
                              {line.replace(/^[0-9]\.\s*|^- \s*/, '')}
                            </li>
                          ))}
                        </ul>
                      );
                    }
                    return <p key={i}>{paragraph}</p>;
                  })}
                </div>

                {/* Article Footer Tags */}
                <div className="mt-8 pt-5 border-t border-slate-100 flex flex-wrap gap-2 ml-4">
                  {selectedItem.tags.map((tag, i) => (
                    <span key={i} className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-slate-50 text-[10px] text-slate-500 font-bold border border-slate-200/50">
                      <Tag className="w-3 h-3 text-slate-400" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="flex items-center space-x-1 px-5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200/50 transition-all cursor-pointer animate-pulse-slow"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Selesai Membaca</span>
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
