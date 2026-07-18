export interface ProfileData {
  name: string;
  title: string;
  university: string;
  semester: string;
  bio: string;
  email: string;
  linkedin: string;
  github: string;
  avatarUrl?: string;
  avatarSeed?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Review Obat' | 'Artikel Kesehatan';
  drugName?: string;
  date: string;
  summary: string;
  content: string;
  tags: string[];
  author: string;
}

export interface MedicationReminder {
  id: string;
  drugName: string;
  time: string; // "HH:MM"
  dosage: string; // e.g. "1 Tablet", "5ml"
  instruction: 'Sebelum Makan' | 'Sesudah Makan' | 'Bersama Makan' | 'Bebas';
  isTaken: boolean;
  takenAt?: string;
}
