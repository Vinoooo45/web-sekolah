import React, { useState } from 'react';
import { useDatabase } from './DatabaseContext';
import { Grade, Student, Attendance } from '../types';
import { exportGradesToExcel } from '../utils/exportUtils';
import { 
  Building2, 
  GraduationCap, 
  UserCheck2, 
  LogOut, 
  Save, 
  Edit3, 
  FileSpreadsheet, 
  Plus, 
  Search, 
  CheckCircle,
  HelpCircle,
  X 
} from 'lucide-react';

export const TeacherDashboard: React.FC = () => {
  const { 
    teachers, 
    students, 
    grades, addGrade, updateGrade, 
    attendance, saveAttendance,
    currentUser, logout 
  } = useDatabase();

  const [activeTab, setActiveTab] = useState<'nilai' | 'absen'>('nilai');
  const [selectedClass, setSelectedClass] = useState('X-IPA-1');
  const [searchQuery, setSearchQuery] = useState('');

  // Attendance Form States
  const [absenDate, setAbsenDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedAttendance, setSelectedAttendance] = useState<Record<string, 'Hadir' | 'Sakit' | 'Izin' | 'Alpa'>>({});

  // Grade Modal Editor State
  const [gradeModal, setGradeModal] = useState<{ open: boolean; student?: Student | null; grade?: Grade | null }>({ open: false });
  const [gTugas, setGTugas] = useState(80);
  const [gUts, setGUts] = useState(80);
  const [gUas, setGUas] = useState(80);
  const [gComment, setGComment] = useState('');

  // Find logged in teacher's profile
  const teacherProfile = teachers.find(t => t.nip === currentUser?.id);
  // Default to a fallback subject if not found
  const designatedSubjectCode = 'MAT'; // In a real case we can map t.subject to subject code
  const designatedSubjectName = teacherProfile?.subject || 'Matematika';

  // Quick subject mapper for export
  const subjectCodeMapper: Record<string, string> = {
    'Matematika': 'MAT',
    'Bahasa Indonesia': 'IND',
    'Bahasa Inggris': 'ING',
    'Fisika': 'FIS',
    'Biologi': 'BIO',
    'Sejarah Indonesia': 'SEJ'
  };
  const currentSubjectCode = subjectCodeMapper[designatedSubjectName] || 'MAT';

  const classStudents = students.filter(s => s.kelas === selectedClass);
  const filteredClassStudents = classStudents.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.nisn.includes(searchQuery)
  );

  // Get all unique classes available
  const classesList = Array.from(new Set(students.map(s => s.kelas))).sort();

  // Calculate grade letter based on Indonesian standard weights
  const computeFinalGradeAndLetter = (tugas: number, uts: number, uas: number) => {
    const final = (tugas * 0.4) + (uts * 0.3) + (uas * 0.3);
    let letter: 'A' | 'B' | 'C' | 'D' | 'E' = 'C';
    if (final >= 85) letter = 'A';
    else if (final >= 75) letter = 'B';
    else if (final >= 65) letter = 'C';
    else if (final >= 55) letter = 'D';
    else letter = 'E';
    return { final, letter };
  };

  // Grade operations trigger
  const handleOpenGradeEditor = (student: Student) => {
    // Look for existing grade for this student in our designated subject
    const existingGrade = grades.find(g => g.studentNisn === student.nisn && g.subjectCode === currentSubjectCode);
    
    if (existingGrade) {
      setGTugas(existingGrade.tugas);
      setGUts(existingGrade.uts);
      setGUas(existingGrade.uas);
      setGComment(existingGrade.comment || '');
      setGradeModal({ open: true, student, grade: existingGrade });
    } else {
      setGTugas(80);
      setGUts(80);
      setGUas(80);
      setGComment('');
      setGradeModal({ open: true, student, grade: null });
    }
  };

  const handleGradeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gradeModal.student) return;

    const { final, letter } = computeFinalGradeAndLetter(gTugas, gUts, gUas);

    const gradeObject: Grade = {
      id: gradeModal.grade ? gradeModal.grade.id : `G_${Date.now()}`,
      studentNisn: gradeModal.student.nisn,
      subjectCode: currentSubjectCode,
      tugas: gTugas,
      uts: gUts,
      uas: gUas,
      finalGrade: final,
      letter,
      comment: gComment || `Telah menyelesaikan materi pelajaran ${designatedSubjectName} dengan baik.`
    };

    if (gradeModal.grade) {
      updateGrade(gradeObject);
    } else {
      addGrade(gradeObject);
    }

    setGradeModal({ open: false });
  };

  // Attendance operation triggers
  const handleAttendanceChange = (studentNisn: string, status: 'Hadir' | 'Sakit' | 'Izin' | 'Alpa') => {
    setSelectedAttendance(prev => ({ ...prev, [studentNisn]: status }));
  };

  const handleSaveAttendance = () => {
    if (classStudents.length === 0) return;

    const attendanceRecords = classStudents.map(s => {
      const status = selectedAttendance[s.nisn] || 'Hadir'; // Default is Present
      return {
        date: absenDate,
        targetId: s.nisn,
        role: 'siswa' as const,
        status
      };
    });

    saveAttendance(attendanceRecords);
    alert(`Berhasil mengirimkan data absensi kelas ${selectedClass} untuk tanggal ${absenDate}.`);
  };

  // Export excel trigger
  const handleExportExcelTrigger = () => {
    // Filter down to general codes
    const subjectsList = [
      { code: 'MAT', name: 'Matematika', kkm: 75 },
      { code: 'IND', name: 'Bahasa Indonesia', kkm: 75 },
      { code: 'ING', name: 'Bahasa Inggris', kkm: 70 },
      { code: 'FIS', name: 'Fisika', kkm: 70 },
      { code: 'BIO', name: 'Biologi', kkm: 72 },
      { code: 'SEJ', name: 'Sejarah Indonesia', kkm: 75 },
    ];
    exportGradesToExcel(grades, students, subjectsList, currentSubjectCode, designatedSubjectName);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans" id="teacher-dashboard-root">
      {/* Dashboard Top bar navigation */}
      <header className="bg-indigo-950 text-white shadow-md px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-600/20">
            <UserCheck2 className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-base font-extrabold tracking-tight">KONSOL DEWAN GURU</h1>
            <p className="text-[10px] text-indigo-300 uppercase tracking-widest font-mono font-medium">E-Raport harian as Guru {designatedSubjectName}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-xs font-bold leading-normal">{teacherProfile?.name || currentUser?.name}</p>
            <p className="text-[9px] text-indigo-300 font-mono uppercase tracking-wider font-semibold">Mata Pelajaran: {designatedSubjectName}</p>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-indigo-900/60 hover:bg-rose-600 rounded-lg text-xs font-bold text-slate-100 transition-all cursor-pointer border border-indigo-800"
          >
            <LogOut className="h-3.5 w-3.5" />
            Keluar Portal
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Navigation Sidebar */}
        <div className="lg:col-span-1 space-y-2">
          <button
            onClick={() => setActiveTab('nilai')}
            className={`w-full text-left px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'nilai' 
                ? 'bg-indigo-650 text-white shadow-md shadow-indigo-600/10' 
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-150'
            }`}
          >
            <GraduationCap className="h-4 w-4" />
            Input Nilai Siswa
          </button>

          <button
            onClick={() => setActiveTab('absen')}
            className={`w-full text-left px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'absen' 
                ? 'bg-indigo-650 text-white shadow-md shadow-indigo-600/10' 
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-150'
            }`}
          >
            <UserCheck2 className="h-4 w-4" />
            Rekam Absen Siswa
          </button>

          {/* Quick Profile Card representing Teacher Details */}
          <div className="p-4 bg-gradient-to-br from-slate-850 to-slate-950 text-white rounded-xl space-y-3.5 shadow-xs border border-slate-800">
            <div>
              <h4 className="font-bold text-[10px] uppercase font-mono tracking-wider text-indigo-400">Biodata Guru Utama</h4>
              <p className="text-xs font-bold mt-1 leading-snug">{teacherProfile?.name}</p>
            </div>
            <div className="space-y-1.5 text-[10px] text-slate-300 font-mono">
              <p>NIP: {teacherProfile?.nip}</p>
              <p>Email: {teacherProfile?.email}</p>
              <p>Ekskul: Pembina Pramuka</p>
              <p>Pendidikan: S2 Manajemen Pend.</p>
            </div>
          </div>
        </div>

        {/* Dashboard Actions */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-150 p-6 space-y-6">

          {/* TAB 1: MANAGE STUDENT GRADES */}
          {activeTab === 'nilai' && (
            <div className="space-y-4" id="view-grade-crud">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">Evaluasi Nilai Rapor Siswa</h3>
                  <p className="text-xs text-slate-500">Pilih rombongan belajar (rombel) di bawah untuk melihat skor harian dan menginput nilai UTS & UAS.</p>
                </div>
                <button
                  onClick={handleExportExcelTrigger}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 cursor-pointer transition-colors shadow-xs"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  Excel Export Nilai
                </button>
              </div>

              {/* Rombel and search filters */}
              <div className="flex flex-col sm:flex-row bg-slate-50 p-2 rounded-xl text-xs gap-2 border border-slate-150">
                <div className="flex-1 relative">
                  <Search className="absolute top-2.5 left-3 text-slate-400 h-3.5 w-3.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari siswa berdasarkan Nama atau NISN..."
                    className="w-full pl-9 pr-4 py-2 bg-white rounded-lg border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 transition-colors"
                  />
                </div>
                
                <div className="flex items-center gap-1 font-mono">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono">Pilih Kelas:</span>
                  <select
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="bg-white px-3 py-1.5 border border-slate-200 rounded-lg outline-none font-bold"
                  >
                    {classesList.map((cls) => (
                      <option key={cls} value={cls}>{cls}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Grades Table Grid */}
              <div className="overflow-x-auto border border-slate-150 rounded-xl">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-150">
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider">NISN</th>
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider">Nama Peserta Didik</th>
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider text-center">Skor Tugas (40%)</th>
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider text-center">UTS (30%)</th>
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider text-center">UAS (30%)</th>
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider text-center">Nilai Akhir</th>
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider text-center">Predikat</th>
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider text-center">Operasi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredClassStudents.map((s) => {
                      const gradeRecord = grades.find(g => g.studentNisn === s.nisn && g.subjectCode === currentSubjectCode);
                      return (
                        <tr key={s.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-3 font-mono font-bold text-slate-600">{s.nisn}</td>
                          <td className="p-3 font-semibold text-slate-900">{s.name}</td>
                          <td className="p-3 text-center font-mono font-medium text-slate-700">{gradeRecord ? gradeRecord.tugas : '-'}</td>
                          <td className="p-3 text-center font-mono font-medium text-slate-700">{gradeRecord ? gradeRecord.uts : '-'}</td>
                          <td className="p-3 text-center font-mono font-medium text-slate-700">{gradeRecord ? gradeRecord.uas : '-'}</td>
                          <td className="p-3 text-center">
                            <span className={`inline-block font-mono font-bold font-semibold ${
                              gradeRecord ? 'text-indigo-600 font-bold' : 'text-slate-400'
                            }`}>
                              {gradeRecord ? gradeRecord.finalGrade.toFixed(1) : '-'}
                            </span>
                          </td>
                          <td className="p-3 text-center">
                            {gradeRecord ? (
                              <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                                gradeRecord.letter === 'A' || gradeRecord.letter === 'B' 
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-150' 
                                  : 'bg-yellow-50 text-yellow-700 border border-yellow-150'
                              }`}>
                                {gradeRecord.letter}
                              </span>
                            ) : '-'}
                          </td>
                          <td className="p-3 text-center">
                            <button
                              onClick={() => handleOpenGradeEditor(s)}
                              className="px-2 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-650 hover:text-white rounded text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-all duration-150 mx-auto"
                            >
                              <Edit3 className="h-3 w-3" />
                              {gradeRecord ? 'Ubah Nilai' : 'Input Nilai'}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                    {filteredClassStudents.length === 0 && (
                      <tr>
                        <td colSpan={8} className="text-center p-12 text-slate-400">
                          Siswa tidak terdaftar di kelas terpilih.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: ATTENDANCE INPUT */}
          {activeTab === 'absen' && (
            <div className="space-y-4" id="view-absen-students">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">Pencatatan Absensi Harian Rombel</h3>
                <p className="text-xs text-slate-500">Rekam status kehadiran siswa di bawah ini secara bertanggung jawab untuk penyerapan data absensi rapor harian.</p>
              </div>

              {/* Attendance filters panel */}
              <div className="flex flex-col sm:flex-row bg-slate-50 p-3 rounded-xl border border-slate-150 justify-between items-center gap-4 text-xs">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-slate-500 font-mono uppercase tracking-wider text-[10px]">Pilih Rombel Kelas:</span>
                  <select
                    value={selectedClass}
                    onChange={(e) => { 
                      setSelectedClass(e.target.value);
                      setSelectedAttendance({}); // clear buffer on selection
                    }}
                    className="bg-white px-3 py-1.5 border border-slate-200 rounded-lg outline-none font-bold"
                  >
                    {classesList.map(cls => (
                      <option key={cls} value={cls}>{cls}</option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="font-bold text-slate-500 font-mono uppercase tracking-wider text-[10px]">Tanggal Presensi:</span>
                  <input
                    type="date"
                    value={absenDate}
                    onChange={(e) => setAbsenDate(e.target.value)}
                    className="bg-white px-3 py-1.5 border border-slate-200 rounded-lg outline-none font-mono"
                  />
                </div>
              </div>

              {/* Students attendance rows list */}
              <div className="border border-slate-150 rounded-xl overflow-hidden divide-y divide-slate-100">
                {classStudents.map((s, idx) => {
                  const stateVal = selectedAttendance[s.nisn] || 'Hadir';
                  return (
                    <div key={s.id} className="p-3 px-4 flex flex-col sm:flex-row items-center justify-between hover:bg-slate-50/50 transition-colors gap-3">
                      <div className="flex items-center space-x-3 text-xs w-full sm:w-auto">
                        <span className="font-mono text-slate-400 font-medium select-none w-5">{(idx + 1).toString().padStart(2, '0')}</span>
                        <div>
                          <p className="font-bold text-slate-900">{s.name}</p>
                          <p className="font-mono text-[9px] text-slate-400 uppercase tracking-widest">NISN: {s.nisn}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {(['Hadir', 'Sakit', 'Izin', 'Alpa'] as const).map(statusValue => (
                          <button
                            key={statusValue}
                            onClick={() => handleAttendanceChange(s.nisn, statusValue)}
                            className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                              stateVal === statusValue
                                ? statusValue === 'Hadir' ? 'bg-emerald-600 text-white shadow-xs' :
                                  statusValue === 'Sakit' ? 'bg-indigo-600 text-white shadow-xs' :
                                  statusValue === 'Izin' ? 'bg-yellow-600 text-white shadow-xs' :
                                  'bg-rose-600 text-white shadow-xs'
                                : 'bg-slate-50 hover:bg-slate-150 text-slate-600 border border-slate-150'
                            }`}
                          >
                            {statusValue}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}

                {classStudents.length === 0 && (
                  <p className="text-center py-16 text-slate-400 text-xs">Siswa tidak terdaftar di kelas terpilih.</p>
                )}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={handleSaveAttendance}
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-850 text-xs font-bold text-white rounded-lg flex items-center gap-1.5 cursor-pointer shadow-md shadow-indigo-600/15"
                >
                  <Save className="h-4 w-4" />
                  Kirim Data Presensi Kelas
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* OVERLAY MODAL: INPUT GRADE */}
      {gradeModal.open && gradeModal.student && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-slate-950/45 backdrop-blur-xs font-sans">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 space-y-4 border border-slate-200 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm">Input & Ubah Nilai Raport</h3>
                <p className="text-[10px] text-slate-500">Mata Pelajaran: {designatedSubjectName}</p>
              </div>
              <button onClick={() => setGradeModal({ open: false })} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-3 bg-indigo-50/50 rounded-xl border border-indigo-100 space-y-1.5 text-xs text-indigo-900 leading-normal">
              <p className="font-bold flex items-center gap-1">
                <CheckCircle className="h-4 w-4 text-indigo-600" />
                Siswa: {gradeModal.student.name}
              </p>
              <p className="font-mono text-[9px] text-slate-500">NISN: {gradeModal.student.nisn} | Kelas: {gradeModal.student.kelas}</p>
            </div>

            <form onSubmit={handleGradeSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px] font-mono">Tugas (40%)</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    required
                    value={gTugas}
                    onChange={(e) => setGTugas(Math.min(100, Math.max(0, parseInt(e.target.value) || 0)))}
                    className="w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 outline-none font-mono text-center font-bold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px] font-mono">UTS (30%)</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    required
                    value={gUts}
                    onChange={(e) => setGUts(Math.min(100, Math.max(0, parseInt(e.target.value) || 0)))}
                    className="w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 outline-none font-mono text-center font-bold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px] font-mono">UAS (30%)</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    required
                    value={gUas}
                    onChange={(e) => setGUas(Math.min(100, Math.max(0, parseInt(e.target.value) || 0)))}
                    className="w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 outline-none font-mono text-center font-bold"
                  />
                </div>
              </div>

              {/* Real-time calculated grade overview */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 grid grid-cols-2 text-center text-xs">
                <div>
                  <p className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500">Nilai Akhir</p>
                  <p className="text-xl font-bold text-indigo-600 font-mono mt-0.5">
                    {((gTugas * 0.4) + (gUts * 0.3) + (gUas * 0.3)).toFixed(1)}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500">Predikat Huruf</p>
                  <p className="text-xl font-bold text-emerald-600 font-mono mt-0.5">
                    {computeFinalGradeAndLetter(gTugas, gUts, gUas).letter}
                  </p>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px] font-mono">Keterangan / Deskripsi Capaian Kompetensi</label>
                <input
                  type="text"
                  value={gComment}
                  onChange={(e) => setGComment(e.target.value)}
                  placeholder="Contoh: Pemahaman konsep aljabar sangat baik, tingkatkan ketelitian..."
                  className="w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 outline-none focus:border-indigo-500"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setGradeModal({ open: false })}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg font-bold cursor-pointer font-sans"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold rounded-lg cursor-pointer shadow-md shadow-indigo-650/15 font-sans"
                >
                  Simpan Nilai
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
