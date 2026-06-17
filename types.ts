export type Role = 'admin' | 'guru' | 'siswa';

export interface Teacher {
  id: string; // NIP
  nip: string;
  name: string;
  email: string;
  subject: string;
  phone: string;
  status: 'PNS' | 'Honorer';
  gender: 'Laki-laki' | 'Perempuan';
}

export interface Student {
  id: string; // NISN
  nisn: string;
  name: string;
  email: string;
  kelas: string;
  gender: 'Laki-laki' | 'Perempuan';
  phone: string;
  status: 'Aktif' | 'Lulus' | 'Mutasi';
}

export interface Subject {
  code: string;
  name: string;
  kkm: number;
}

export interface Grade {
  id: string;
  studentNisn: string;
  subjectCode: string;
  tugas: number;
  uts: number;
  uas: number;
  finalGrade: number;
  letter: 'A' | 'B' | 'C' | 'D' | 'E';
  comment: string;
}

export interface Attendance {
  id: string;
  date: string; // YYYY-MM-DD
  targetId: string; // NIP or NISN
  role: 'guru' | 'siswa';
  status: 'Hadir' | 'Sakit' | 'Izin' | 'Alpa';
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'Akademik' | 'Kesiswaan' | 'Penting' | 'Informasi';
}

export interface SchoolStats {
  totalStudents: number;
  totalTeachers: number;
  accredited: string;
  establishedYear: number;
}
