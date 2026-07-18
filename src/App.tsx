/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ProfileData, PortfolioItem, MedicationReminder } from './types';
import { defaultProfile, defaultPortfolio, defaultReminders } from './data';
import Header from './components/Header';
import ProfileSection from './components/ProfileSection';
import PortfolioSection from './components/PortfolioSection';
import ReminderSection from './components/ReminderSection';
import { Activity, Mail, Heart, Github, Linkedin, Clipboard, GraduationCap, ShieldAlert } from 'lucide-react';

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(defaultProfile);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(defaultPortfolio);
  const [reminders, setReminders] = useState<MedicationReminder[]>(defaultReminders);
  const [activeSection, setActiveSection] = useState<string>('profil');

  // Load from LocalStorage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem('pharm_profile');
    const savedPortfolio = localStorage.getItem('pharm_portfolio');
    const savedReminders = localStorage.getItem('pharm_reminders');

    if (savedProfile) {
      try {
        setProfile(JSON.parse(savedProfile));
      } catch (e) {
        console.error('Failed parsing profile from localStorage', e);
      }
    }
    if (savedPortfolio) {
      try {
        setPortfolio(JSON.parse(savedPortfolio));
      } catch (e) {
        console.error('Failed parsing portfolio from localStorage', e);
      }
    }
    if (savedReminders) {
      try {
        setReminders(JSON.parse(savedReminders));
      } catch (e) {
        console.error('Failed parsing reminders from localStorage', e);
      }
    }
  }, []);

  // Save changes to LocalStorage
  const handleUpdateProfile = (updated: ProfileData) => {
    setProfile(updated);
    localStorage.setItem('pharm_profile', JSON.stringify(updated));
  };

  const handleAddItem = (newItem: PortfolioItem) => {
    const updated = [newItem, ...portfolio];
    setPortfolio(updated);
    localStorage.setItem('pharm_portfolio', JSON.stringify(updated));
  };

  const handleAddReminder = (newReminder: MedicationReminder) => {
    const updated = [...reminders, newReminder];
    setReminders(updated);
    localStorage.setItem('pharm_reminders', JSON.stringify(updated));
  };

  const handleToggleReminder = (id: string) => {
    const updated = reminders.map((r) => {
      if (r.id === id) {
        const nextTaken = !r.isTaken;
        return {
          ...r,
          isTaken: nextTaken,
          takenAt: nextTaken
            ? new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false })
            : undefined,
        };
      }
      return r;
    });
    setReminders(updated);
    localStorage.setItem('pharm_reminders', JSON.stringify(updated));
  };

  const handleDeleteReminder = (id: string) => {
    const updated = reminders.filter((r) => r.id !== id);
    setReminders(updated);
    localStorage.setItem('pharm_reminders', JSON.stringify(updated));
  };

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['profil', 'portofolio', 'pengingat'];
      const scrollPosition = window.scrollY + 200; // Offset for header

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      
      {/* Sticky Header */}
      <Header activeSection={activeSection} />

      {/* Main Sections */}
      <main className="flex-grow">
        
        {/* Profile / Hero Section */}
        <ProfileSection 
          profile={profile} 
          onUpdateProfile={handleUpdateProfile} 
        />

        {/* Portfolio Showcase Section */}
        <PortfolioSection 
          portfolioItems={portfolio} 
          onAddItem={handleAddItem} 
          authorName={profile.name}
        />

        {/* Interactive Medication Reminders Section */}
        <ReminderSection 
          reminders={reminders} 
          onAddReminder={handleAddReminder} 
          onToggleReminder={handleToggleReminder} 
          onDeleteReminder={handleDeleteReminder} 
        />

      </main>

      {/* Professional Editorial Footer */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-850 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-slate-800">
            
            {/* Branding Column */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-600 text-white shadow">
                  <Activity className="w-4.5 h-4.5" />
                </div>
                <span className="font-sans font-bold text-base text-white tracking-tight">
                  Portfolio Farmasi
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                Wadah personal branding mahasiswa Farmasi yang berdedikasi tinggi pada penyediaan informasi obat kredibel dan kepatuhan pasien klinis.
              </p>
            </div>

            {/* Academic Honor / Pledge Column */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-500">
                Komitmen Profesional
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-400">
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-500 mt-0.5">•</span>
                  <span><strong>Efikasi (Efficacy):</strong> Menjaga presisi terapi sediaan obat.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-500 mt-0.5">•</span>
                  <span><strong>Keamanan (Safety):</strong> Meminimalisir risiko efek samping klinis.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emerald-500 mt-0.5">•</span>
                  <span><strong>Kepatuhan (Adherence):</strong> Edukasi pentingnya konsumsi tepat waktu.</span>
                </li>
              </ul>
            </div>

            {/* Contact / Quick Info Column */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-500">
                Hubungi Akademisi
              </h4>
              <div className="space-y-2 text-xs text-slate-400">
                <p className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="hover:text-white transition-colors">{profile.email}</span>
                </p>
                <div className="flex items-center space-x-2.5 pt-1">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded bg-slate-800 hover:bg-slate-750 text-slate-400 hover:text-white transition-all"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded bg-slate-800 hover:bg-slate-750 text-slate-400 hover:text-white transition-all"
                    title="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Copyright Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 text-[11px] text-slate-500">
            <p>
              &copy; {new Date().getFullYear()} {profile.name}. Hak Cipta Dilindungi.
            </p>
            <p className="flex items-center space-x-1">
              <span>Dibuat dengan dedikasi untuk Patient Safety &amp; Edukasi Farmasi</span>
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}

