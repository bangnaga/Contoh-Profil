import { useState, useEffect } from 'react';
import { Activity, Clock, FileText, Pill, User } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  const [time, setTime] = useState<string>('');
  const [dateStr, setDateStr] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }));
      setDateStr(now.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navItems = [
    { id: 'profil', label: 'Profil', icon: User },
    { id: 'portofolio', label: 'Portofolio', icon: FileText },
    { id: 'pengingat', label: 'Pengingat Obat', icon: Pill },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Pharmacy Logo & Title */}
        <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => scrollToSection('profil')}>
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-md shadow-emerald-200/40">
            <Activity className="w-5.5 h-5.5" />
            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-white" />
          </div>
          <div>
            <span className="font-sans font-bold text-lg text-slate-800 tracking-tight leading-none block">
              Fauzi Pharm
            </span>
            <span className="font-mono text-[9px] text-emerald-600 font-bold tracking-widest uppercase block mt-0.5">
              Personal Brand
            </span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="hidden md:flex items-center space-x-1 bg-slate-100/60 p-1 rounded-full border border-slate-200/30">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex items-center space-x-1.5 px-4.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/10'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                }`}
              >
                <IconComponent className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Live Ticking Clock */}
        <div className="flex items-center space-x-3 bg-emerald-50/40 border border-emerald-100/60 px-3.5 py-1.5 rounded-xl">
          <Clock className="w-4 h-4 text-emerald-600 animate-spin-slow" />
          <div className="text-right">
            <span className="font-mono text-sm font-bold text-slate-800 block leading-tight">
              {time || '00:00:00'}
            </span>
            <span className="text-[9px] text-emerald-600 font-bold uppercase tracking-wider block leading-none">
              {dateStr || 'Memuat...'}
            </span>
          </div>
        </div>

      </div>
    </header>
  );
}
