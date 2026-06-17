import React, { useState } from 'react';
import { useDatabase } from './DatabaseContext';
import { exportRaportToPDF } from '../utils/exportUtils';
import { 
  Building2, 
  GraduationCap, 
  FileText, 
  Download, 
  LogOut, 
  Calendar, 
  Award, 
  CheckCircle, 
  AlertCircle,
  HelpCircle,
  Clock 
} from 'lucide-react';

export const StudentDashboard: React.FC = () => {
  const { 
    students, 
    grades, 
    subjects, 
    attendance, 
    currentUser, 
    logout 
  } = useDatabase();

  const [activeTab, setActiveTab] = useState<'raport' | 'kehadiran'>('raport');

  // Find logged in student info
  const studentProfile = students.find(s => s.nisn === currentUser?.id);
  const activeNisn = studentProfile?.nisn || '';

  // Filter student grades and attendance
  const studentGrades = grades.filter(g => g.studentNisn === activeNisn);
  const studentAttendance = attendance.filter(a => a.targetId === activeNisn && a.role === 'siswa');

  // Attendance tallies
  const tallies = studentAttendance.reduce((acc, curr) => {
    acc[curr.status] = (acc[curr.status] || 0) + 1;
    return acc;
  }, { Hadir: 0, Sakit: 0, Izin: 0, Alpa: 0 });

  // Calculate report averages
  const overallAverageGrade = studentGrades.length > 0 
    ? studentGrades.reduce((acc, curr) => acc + curr.finalGrade, 0) / studentGrades.length 
    : 0;

  // Custom grade description list
  const getCompetenceDescription = (letter: string) => {
    if (letter === 'A') return 'Menunjukkan penguasaan kompetensi yang sangat memuaskan di atas rata-rata kelas.';
    if (letter === 'B') return 'Menunjukkan penguasaan kompetensi yang baik dan tuntas penuh.';
    if (letter === 'C') return 'Penguasaan kompetensi cukup memadai, hendaknya diperkuat materi prasyarat.';
    return 'Belum mencapai ketuntasan minimum kompetensi dasar mata pelajaran.';
  };

  // Trigger PDF Report download
  const handleDownloadPDF = () => {
    if (!studentProfile) return;
    // Subject fallback mapped inside to make sure compilation safe
    const subjectsMap = [
      { code: 'MAT', name: 'Matematika', kkm: 75 },
      { code: 'IND', name: 'Bahasa Indonesia', kkm: 75 },
      { code: 'ING', name: 'Bahasa Inggris', kkm: 70 },
      { code: 'FIS', name: 'Fisika', kkm: 70 },
      { code: 'BIO', name: 'Biologi', kkm: 72 },
      { code: 'SEJ', name: 'Sejarah Indonesia', kkm: 75 },
    ];
    exportRaportToPDF(studentProfile, grades, subjectsMap, attendance);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans" id="student-dashboard-root">
      
      {/* Top Header navbar banner for student view */}
      <header className="bg-indigo-950 text-white shadow-md px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-600/20">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-base font-extrabold tracking-tight">PORTAL PESERTA DIDIK</h1>
            <p className="text-[10px] text-indigo-300 uppercase tracking-widest font-mono">Laporan belajar / E-Raport SMAN Harapan Bangsa</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-xs font-bold leading-none">{studentProfile?.name || currentUser?.name}</p>
            <p className="text-[9px] text-indigo-300 font-mono mt-0.5 font-medium uppercase tracking-wider">KELAS: {studentProfile?.kelas} • NISN: {studentProfile?.nisn}</p>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-indigo-900/60 hover:bg-indigo-850 rounded-lg text-xs font-bold text-slate-100 cursor-pointer transition-all border border-indigo-800"
          >
            <LogOut className="h-3.5 w-3.5" />
            Keluar Portal
          </button>
        </div>
      </header>

      {/* Main Grid Content body */}
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Navigation Sidebar panel */}
        <div className="lg:col-span-1 space-y-2">
          <button
            onClick={() => setActiveTab('raport')}
            className={`w-full text-left px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'raport' 
                ? 'bg-indigo-650 text-white shadow-md shadow-indigo-600/10' 
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-150'
            }`}
          >
            <FileText className="h-4 w-4" />
            Raport Semester Genap
          </button>

          <button
            onClick={() => setActiveTab('kehadiran')}
            className={`w-full text-left px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'kehadiran' 
                ? 'bg-indigo-650 text-white shadow-md shadow-indigo-600/10' 
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-150'
            }`}
          >
            <Calendar className="h-4 w-4" />
            Riwayat Kehadiran
          </button>

          {/* Quick Info summary metrics box */}
          <div className="p-4 bg-white rounded-xl border border-slate-150 space-y-4 shadow-2xs">
            <div>
              <h4 className="font-bold text-[10px] uppercase font-mono tracking-wider text-slate-400">Ringkasan Akademis</h4>
              <p className="text-2xl font-black font-mono text-indigo-600 mt-1">{overallAverageGrade.toFixed(1)}</p>
              <p className="text-[10px] text-slate-500 font-medium">Rata-rata Nilai Rapor</p>
            </div>
            
            <div className="border-t border-slate-100 pt-3 grid grid-cols-3 text-center gap-2 font-mono">
              <div>
                <p className="text-[9px] text-slate-400 font-bold uppercase">Sakit</p>
                <p className="text-xs font-bold text-indigo-700 mt-0.5">{tallies.Sakit}</p>
              </div>
              <div>
                <p className="text-[9px] text-slate-400 font-bold uppercase">Izin</p>
                <p className="text-xs font-bold text-yellow-600 mt-0.5">{tallies.Izin}</p>
              </div>
              <div>
                <p className="text-[9px] text-slate-400 font-bold uppercase">Alpa</p>
                <p className="text-xs font-bold text-rose-600 mt-0.5">{tallies.Alpa}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Tab pane Display */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-150 p-6 space-y-6">
          
          {/* TAB 1: ACCREDITED INTERACTIVE RAPORT SHEET */}
          {activeTab === 'raport' && (
            <div className="space-y-6" id="view-student-raport">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4 gap-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900 tracking-tight">Laporan Hasil Belajar (Raport Digital)</h3>
                  <p className="text-xs text-slate-500">Lembaran evaluasi akademis resmi hasil belajar Penilaian Akhir Semester (PAS).</p>
                </div>
                
                <button
                  onClick={handleDownloadPDF}
                  className="px-4 py-2.5 bg-emerald-650 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-xs rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer shadow-md shadow-emerald-500/10"
                >
                  <Download className="h-4 w-4" />
                  Minta Dokumen Rapor (PDF)
                </button>
              </div>

              {/* Bio Grid */}
              <div className="p-4 bg-slate-50 rounded-xl grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
                <div>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Nama Peserta</p>
                  <p className="font-bold text-slate-800 mt-0.5">{studentProfile?.name}</p>
                </div>
                <div>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Nomor NISN</p>
                  <p className="font-bold text-slate-800 mt-0.5">{studentProfile?.nisn}</p>
                </div>
                <div>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Kelas Paralel</p>
                  <p className="font-bold text-slate-800 mt-0.5">{studentProfile?.kelas}</p>
                </div>
                <div>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Tahun Pelajaran</p>
                  <p className="font-bold text-slate-800 mt-0.5">2025/2026 (Genap)</p>
                </div>
              </div>

              {/* Subject scores Grid */}
              <div className="overflow-x-auto border border-slate-150 rounded-xl">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-150">
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider">Mata Pelajaran</th>
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider text-center">KKM</th>
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider text-center">Nilai Angka</th>
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider text-center">Predikat</th>
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider">Deskripsi Capaian Kompetensi / Guru</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {subjects.map((subj) => {
                      const gradeRecord = studentGrades.find(g => g.subjectCode === subj.code);
                      const isComplete = gradeRecord ? gradeRecord.finalGrade >= subj.kkm : false;
                      
                      return (
                        <tr key={subj.code} className="hover:bg-slate-50/25 transition-colors">
                          <td className="p-3 font-bold text-slate-900">{subj.name}</td>
                          <td className="p-3 text-center font-mono text-slate-500">{subj.kkm}</td>
                          <td className="p-3 text-center font-mono font-bold">
                            {gradeRecord ? (
                              <span className={isComplete ? 'text-indigo-650 font-bold' : 'text-rose-600 font-bold'}>
                                {gradeRecord.finalGrade.toFixed(0)}
                              </span>
                            ) : (
                              <span className="text-slate-300">-</span>
                            )}
                          </td>
                          <td className="p-3 text-center font-bold">
                            {gradeRecord ? (
                              <span className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                gradeRecord.letter === 'A' || gradeRecord.letter === 'B' 
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-150' 
                                  : 'bg-yellow-50 text-yellow-700 border border-yellow-150'
                              }`}>
                                {gradeRecord.letter}
                              </span>
                            ) : '-'}
                          </td>
                          <td className="p-3 text-slate-600 italic leading-snug">
                            {gradeRecord ? (
                              <div className="space-y-1">
                                <p className="font-semibold text-slate-800 font-sans not-italic text-[11px]">{gradeRecord.comment}</p>
                                <p className="text-[10px] text-slate-400 font-mono">({getCompetenceDescription(gradeRecord.letter)})</p>
                              </div>
                            ) : (
                              <span className="text-slate-350">Nilai mata pelajaran belum dirilis oleh guru bersangkutan.</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Remarks Wali Kelas and Extracuriculars panel */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-4 rounded-xl border border-slate-150 font-sans">
                <div className="space-y-2">
                  <h4 className="font-extrabold text-slate-800 text-xs flex items-center gap-1">
                    <Award className="h-4 w-4 text-emerald-600" />
                    Ekstrakurikuler Pendidikan
                  </h4>
                  <ul className="text-xs text-slate-600 space-y-1.5 font-sans">
                    <li className="flex items-center justify-between p-1.5 px-2 bg-white rounded-lg border border-slate-100">
                      <span className="font-medium text-slate-800">1. Pramuka Wajib</span>
                      <span className="font-bold text-emerald-600 text-[10px] font-mono">Nilai: A (Amat Baik)</span>
                    </li>
                    <li className="flex items-center justify-between p-1.5 px-2 bg-white rounded-lg border border-slate-100">
                      <span className="font-medium text-slate-800">2. Karya Ilmiah Remaja (KIR)</span>
                      <span className="font-bold text-indigo-650 text-[10px] font-mono">Nilai: B (Baik)</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-2 text-xs">
                  <h4 className="font-extrabold text-slate-800 text-xs flex items-center gap-1">
                    <AlertCircle className="h-4 w-4 text-indigo-600" />
                    Uraian Catatan Pembimbing Wali Kelas
                  </h4>
                  <div className="p-2.5 bg-white rounded-lg border border-slate-100 italic text-slate-600 leading-normal">
                    {overallAverageGrade >= 85 
                      ? 'Prestasi akademik ananda luar biasa di kancah sekolah. Pertahankan semangat belajar yang berbinar dan terus kembangkan bakat kepemimpinan di OSIS!'
                      : overallAverageGrade >= 75
                        ? 'Partisipasi ananda di kelas sudah sangat memuaskan harian. Perbanyak latihan analisis kuantitatif IPA agar prestasi semester depan kian gemilang.'
                        : 'Belajar lebih giat lagi di rumah ya, ananda. Jangan patah semangat, kembangkan metode belajarmu bersama bimbingan guru dan wali kelas.'
                    }
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DETAILED PERSONAL ATTENDANCE */}
          {activeTab === 'kehadiran' && (
            <div className="space-y-4" id="view-student-absen-log">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">Log Riwayat Presensi Peserta Didik</h3>
                <p className="text-xs text-slate-500">Detail kalender dan catatan keterlambatan atau ketidakhadiran dalam semester harian berjalan.</p>
              </div>

              {/* List attendance items */}
              <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
                {studentAttendance.map((a) => (
                  <div key={a.id} className="p-3 bg-slate-50/50 rounded-xl border border-slate-150 flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-3">
                      <Calendar className="h-4 w-4 text-slate-400" />
                      <div>
                        <p className="font-bold text-slate-850">Laporan Kehadiran Kelas</p>
                        <p className="font-mono text-[9px] text-slate-400">ID Absensi: {a.id}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-[10px] text-slate-500">{a.date}</span>
                      <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold ${
                        a.status === 'Hadir' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                        a.status === 'Sakit' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' :
                        a.status === 'Izin' ? 'bg-yellow-50 text-yellow-700 border border-yellow-250' :
                        'bg-rose-50 text-rose-750 border border-rose-200'
                      }`}>
                        {a.status}
                      </span>
                    </div>
                  </div>
                ))}

                {studentAttendance.length === 0 && (
                  <div className="text-center py-16 text-slate-400">
                    <Calendar className="h-8 w-8 mx-auto text-slate-300 stroke-1 mb-2" />
                    Belum ada rekaman presensi harian untuk NISN Anda.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
