import React, { useState } from 'react';
import { useDatabase } from './DatabaseContext';
import { Teacher, Student, Announcement, Attendance } from '../types';
import { 
  Users2, 
  GraduationCap, 
  Plus, 
  Edit3, 
  Trash2, 
  Search, 
  LogOut, 
  RotateCcw, 
  Bell, 
  Calendar, 
  UserPlus, 
  FileSpreadsheet, 
  UserCheck2,
  SlidersHorizontal,
  X
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { 
    teachers, addTeacher, updateTeacher, deleteTeacher,
    students, addStudent, updateStudent, deleteStudent,
    announcements, addAnnouncement, updateAnnouncement, deleteAnnouncement,
    attendance, saveAttendance, deleteAttendance,
    currentUser, logout, resetDatabase 
  } = useDatabase();

  const [activeTab, setActiveTab] = useState<'guru' | 'siswa' | 'absen' | 'pengumuman'>('guru');

  // Search & filters
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState('Semua');

  // Modal triggers
  const [teacherModal, setTeacherModal] = useState<{ open: boolean; mode: 'add' | 'edit'; data?: Teacher | null }>({ open: false, mode: 'add' });
  const [studentModal, setStudentModal] = useState<{ open: boolean; mode: 'add' | 'edit'; data?: Student | null }>({ open: false, mode: 'add' });
  const [announcementModal, setAnnouncementModal] = useState<{ open: boolean; mode: 'add' | 'edit'; data?: Announcement | null }>({ open: false, mode: 'add' });

  // Teacher Form States (under NIP/id)
  const [tNip, setTNip] = useState('');
  const [tName, setTName] = useState('');
  const [tEmail, setTEmail] = useState('');
  const [tSubject, setTSubject] = useState('');
  const [tPhone, setTPhone] = useState('');
  const [tStatus, setTStatus] = useState<'PNS' | 'Honorer'>('PNS');
  const [tGender, setTGender] = useState<'Laki-laki' | 'Perempuan'>('Laki-laki');

  // Student Form States
  const [sNisn, setSNisn] = useState('');
  const [sName, setSName] = useState('');
  const [sEmail, setSEmail] = useState('');
  const [sKelas, setSKelas] = useState('');
  const [sPhone, setSPhone] = useState('');
  const [sStatus, setSStatus] = useState<'Aktif' | 'Lulus' | 'Mutasi'>('Aktif');
  const [sGender, setSGender] = useState<'Laki-laki' | 'Perempuan'>('Laki-laki');

  // Announcement Form States
  const [aTitle, setATitle] = useState('');
  const [aContent, setAContent] = useState('');
  const [aCategory, setACategory] = useState<'Penting' | 'Akademik' | 'Kesiswaan' | 'Informasi'>('Informasi');

  // Attendance Form for Guru State
  const [absenDate, setAbsenDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTeachersAbsen, setSelectedTeachersAbsen] = useState<Record<string, 'Hadir' | 'Sakit' | 'Izin' | 'Alpa'>>({});

  // Reset form helper
  const clearTeacherForm = () => {
    setTNip('');
    setTName('');
    setTEmail('');
    setTSubject('');
    setTPhone('');
    setTStatus('PNS');
    setTGender('Laki-laki');
  };

  const clearStudentForm = () => {
    setSNisn('');
    setSName('');
    setSEmail('');
    setSKelas('');
    setSPhone('');
    setSStatus('Aktif');
    setSGender('Laki-laki');
  };

  const clearAnnouncementForm = () => {
    setATitle('');
    setAContent('');
    setACategory('Informasi');
  };

  // Handlers Teacher
  const handleOpenAddTeacher = () => {
    clearTeacherForm();
    setTeacherModal({ open: true, mode: 'add' });
  };

  const handleOpenEditTeacher = (t: Teacher) => {
    setTNip(t.nip);
    setTName(t.name);
    setTEmail(t.email);
    setTSubject(t.subject);
    setTPhone(t.phone);
    setTStatus(t.status);
    setTGender(t.gender);
    setTeacherModal({ open: true, mode: 'edit', data: t });
  };

  const handleTeacherSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tNip || !tName || !tSubject) return;

    const teacherObj: Teacher = {
      id: tNip,
      nip: tNip,
      name: tName,
      email: tEmail || `${tName.toLowerCase().replace(/\s+/g, '')}@sekolah.sch.id`,
      subject: tSubject,
      phone: tPhone,
      status: tStatus,
      gender: tGender,
    };

    if (teacherModal.mode === 'add') {
      addTeacher(teacherObj);
    } else {
      updateTeacher(teacherObj);
    }
    setTeacherModal({ open: false, mode: 'add' });
    clearTeacherForm();
  };

  // Handlers Student
  const handleOpenAddStudent = () => {
    clearStudentForm();
    setStudentModal({ open: true, mode: 'add' });
  };

  const handleOpenEditStudent = (s: Student) => {
    setSNisn(s.nisn);
    setSName(s.name);
    setSEmail(s.email);
    setSKelas(s.kelas);
    setSPhone(s.phone);
    setSStatus(s.status);
    setSGender(s.gender);
    setStudentModal({ open: true, mode: 'edit', data: s });
  };

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sNisn || !sName || !sKelas) return;

    const studentObj: Student = {
      id: sNisn,
      nisn: sNisn,
      name: sName,
      email: sEmail || `${sName.toLowerCase().replace(/\s+/g, '')}@siswa.sch.id`,
      kelas: sKelas,
      gender: sGender,
      phone: sPhone,
      status: sStatus,
    };

    if (studentModal.mode === 'add') {
      addStudent(studentObj);
    } else {
      updateStudent(studentObj);
    }
    setStudentModal({ open: false, mode: 'add' });
    clearStudentForm();
  };

  // Handlers Announcement
  const handleOpenAddAnnouncement = () => {
    clearAnnouncementForm();
    setAnnouncementModal({ open: true, mode: 'add' });
  };

  const handleOpenEditAnnouncement = (ann: Announcement) => {
    setATitle(ann.title);
    setAContent(ann.content);
    setACategory(ann.category);
    setAnnouncementModal({ open: true, mode: 'edit', data: ann });
  };

  const handleAnnouncementSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aTitle || !aContent) return;

    const annObj: Announcement = {
      id: announcementModal.mode === 'add' ? `P_${Date.now()}` : announcementModal.data!.id,
      title: aTitle,
      content: aContent,
      category: aCategory,
      date: new Date().toISOString().split('T')[0]
    };

    if (announcementModal.mode === 'add') {
      addAnnouncement(annObj);
    } else {
      updateAnnouncement(annObj);
    }
    setAnnouncementModal({ open: false, mode: 'add' });
    clearAnnouncementForm();
  };

  // Guru Attendance Submissions
  const handleTeacherAbsenStatusChange = (nip: string, status: 'Hadir' | 'Sakit' | 'Izin' | 'Alpa') => {
    setSelectedTeachersAbsen(prev => ({ ...prev, [nip]: status }));
  };

  const handleSaveTeachersAbsen = () => {
    const listToSave = teachers.map(t => {
      const status = selectedTeachersAbsen[t.nip] || 'Hadir';
      return {
        date: absenDate,
        targetId: t.nip,
        role: 'guru' as const,
        status
      };
    });
    
    saveAttendance(listToSave);
    alert(`Berhasil melapor absensi guru untuk tanggal ${absenDate}.`);
  };

  // Filters teachers list
  const filteredTeachers = teachers.filter(t => 
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.nip.includes(searchQuery) ||
    t.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Filters students list
  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.nisn.includes(searchQuery);
    const matchesClass = classFilter === 'Semua' ? true : s.kelas === classFilter;
    return matchesSearch && matchesClass;
  });

  // Extract unique classes for student filter
  const classesList = Array.from(new Set(students.map(s => s.kelas))).sort();

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans" id="admin-dashboard-root">
      {/* Top dashboard control bar */}
      <header className="bg-indigo-950 text-white shadow-md px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-indigo-900">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-600/20">
            <Users2 className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-base font-extrabold tracking-tight">KONSOL ADMINISTRATOR</h1>
            <p className="text-[10px] text-indigo-300 uppercase tracking-widest font-mono font-medium">E-Raport SMAN Harapan Bangsa</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="text-right hidden md:block">
            <p className="text-xs font-bold leading-none">{currentUser?.name}</p>
            <p className="text-[9px] text-indigo-300 font-mono mt-0.5 uppercase tracking-wider font-semibold">Role: SUPERUSER_ADMIN</p>
          </div>
          
          <button
            onClick={resetDatabase}
            className="flex items-center gap-1.5 px-3 py-2 bg-rose-600/20 text-rose-300 hover:bg-rose-600/35 text-xs font-bold rounded-lg transition-colors cursor-pointer border border-rose-500/10"
            title="Reset seluruh tabel database ke bawaan pabrik harian"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Data
          </button>
          
          <button
            onClick={logout}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-indigo-900/60 hover:bg-indigo-850 rounded-lg text-xs font-bold text-slate-100 transition-all cursor-pointer border border-indigo-850"
          >
            <LogOut className="h-3.5 w-3.5" />
            Keluar Portal
          </button>
        </div>
      </header>

      {/* Main grid contents */}
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Left pane navigation */}
        <div className="lg:col-span-1 space-y-2">
          <button
            onClick={() => { setActiveTab('guru'); setSearchQuery(''); }}
            className={`w-full text-left px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center justify-between cursor-pointer ${
              activeTab === 'guru' 
                ? 'bg-indigo-650 text-white shadow-md shadow-indigo-600/10' 
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-150'
            }`}
          >
            <span className="flex items-center gap-2">
              <Users2 className="h-4 w-4" />
              Kelola Data Guru
            </span>
            <span className={`text-[10px] py-0.5 px-1.5 rounded-full font-bold ${activeTab === 'guru' ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-600'}`}>
              {teachers.length}
            </span>
          </button>
          
          <button
            onClick={() => { setActiveTab('siswa'); setSearchQuery(''); }}
            className={`w-full text-left px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center justify-between cursor-pointer ${
              activeTab === 'siswa' 
                ? 'bg-indigo-650 text-white shadow-md shadow-indigo-600/10' 
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-150'
            }`}
          >
            <span className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4" />
              Kelola Data Siswa
            </span>
            <span className={`text-[10px] py-0.5 px-1.5 rounded-full font-bold ${activeTab === 'siswa' ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-600'}`}>
              {students.length}
            </span>
          </button>

          <button
            onClick={() => { setActiveTab('absen'); setSearchQuery(''); }}
            className={`w-full text-left px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center justify-between cursor-pointer ${
              activeTab === 'absen' 
                ? 'bg-indigo-650 text-white shadow-md shadow-indigo-600/10' 
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-150'
            }`}
          >
            <span className="flex items-center gap-2">
              <UserCheck2 className="h-4 w-4" />
              Absensi Guru & Siswa
            </span>
          </button>

          <button
            onClick={() => { setActiveTab('pengumuman'); setSearchQuery(''); }}
            className={`w-full text-left px-4 py-3 text-xs font-bold rounded-xl transition-all flex items-center justify-between cursor-pointer ${
              activeTab === 'pengumuman' 
                ? 'bg-indigo-650 text-white shadow-md shadow-indigo-600/10' 
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-150'
            }`}
          >
            <span className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Kelola Pengumuman
            </span>
            <span className={`text-[10px] py-0.5 px-1.5 rounded-full font-bold ${activeTab === 'pengumuman' ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-600'}`}>
              {announcements.length}
            </span>
          </button>
        </div>

        {/* Right pane contents */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-150 p-6 space-y-6">

          {/* TAB 1: KELOLA GURU */}
          {activeTab === 'guru' && (
            <div className="space-y-4" id="view-guru-crud">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">Data Dewan Guru Terdaftar</h3>
                  <p className="text-xs text-slate-500">Gunakan tabel ini untuk menambah, memodifikasi, atau mencabut hak akses guru mata pelajaran.</p>
                </div>
                <button
                  onClick={handleOpenAddTeacher}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 font-bold text-xs text-white rounded-lg flex items-center gap-1.5 cursor-pointer shadow-md shadow-indigo-650/10 transition-all duration-150"
                >
                  <Plus className="h-4 w-4" />
                  Tambah Guru Baru
                </button>
              </div>

              {/* Filters list bar */}
              <div className="flex bg-slate-50 p-2 rounded-xl text-xs gap-2 border border-slate-150">
                <div className="flex-1 relative">
                  <Search className="absolute top-2.5 left-3 text-slate-400 h-3.5 w-3.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari guru berdasarkan Nama, NIP, atau Mapel..."
                    className="w-full pl-9 pr-4 py-2 bg-white rounded-lg border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 transition-colors"
                  />
                </div>
              </div>

              {/* Table list */}
              <div className="overflow-x-auto border border-slate-150 rounded-xl">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-150">
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider">NIP / Username</th>
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider">Nama Lengkap</th>
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider">Mata Pelajaran</th>
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider">Status Hubungan</th>
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider text-center">Aksi Operasi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredTeachers.map((t) => (
                      <tr key={t.id} className="hover:bg-slate-50/55 transition-colors">
                        <td className="p-3 font-mono font-bold text-slate-700">{t.nip}</td>
                        <td className="p-3 font-medium text-slate-900">{t.name}</td>
                        <td className="p-3 text-slate-600">{t.subject}</td>
                        <td className="p-3">
                          <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-bold ${
                            t.status === 'PNS' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-50 text-slate-600 border border-slate-200'
                          }`}>
                            {t.status}
                          </span>
                        </td>
                        <td className="p-3 flex justify-center items-center gap-2">
                          <button
                            onClick={() => handleOpenEditTeacher(t)}
                            className="p-1 px-2 border border-slate-200 bg-white hover:bg-slate-100 rounded text-[10px] font-bold text-slate-700 flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            <Edit3 className="h-3 w-3 text-indigo-600" />
                            Ubah
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Apakah Anda yakin ingin menghapus data guru: ${t.name}?`)) {
                                deleteTeacher(t.id);
                              }
                            }}
                            className="p-1 px-2 border border-red-200 bg-white hover:bg-red-50 rounded text-[10px] font-bold text-red-600 flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="h-3 w-3" />
                            Hapus
                          </button>
                        </td>
                      </tr>
                    ))}
                    {filteredTeachers.length === 0 && (
                      <tr>
                        <td colSpan={5} className="text-center p-12 text-slate-400">
                          Guru tidak ditemukan sesuai filter pencarian.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: KELOLA SISWA */}
          {activeTab === 'siswa' && (
            <div className="space-y-4" id="view-siswa-crud">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">Data Peserta Didik Aktif</h3>
                  <p className="text-xs text-slate-500">Dashboard administrator untuk memasukkan, merubah unit kelas, atau memutasikan data siswa.</p>
                </div>
                <button
                  onClick={handleOpenAddStudent}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 font-bold text-xs text-white rounded-lg flex items-center gap-1.5 cursor-pointer shadow-md shadow-indigo-650/10 transition-all duration-150"
                >
                  <UserPlus className="h-4 w-4" />
                  Tambah Siswa Baru
                </button>
              </div>

              {/* Filters siswa bar */}
              <div className="flex flex-col sm:flex-row bg-slate-50 p-2 rounded-xl text-xs gap-2 border border-slate-150">
                <div className="flex-1 relative">
                  <Search className="absolute top-2.5 left-3 text-slate-400 h-3.5 w-3.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari siswa berdasarkan Nama atau Kode NISN..."
                    className="w-full pl-9 pr-4 py-2 bg-white rounded-lg border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 transition-colors"
                  />
                </div>
                
                <div className="flex items-center gap-1">
                  <SlidersHorizontal className="h-4 w-4 text-slate-400" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Kelas:</span>
                  <select
                    value={classFilter}
                    onChange={(e) => setClassFilter(e.target.value)}
                    className="bg-white px-2 py-1.5 border border-slate-200 rounded-lg outline-none font-medium"
                  >
                    <option value="Semua">Semua Rombel</option>
                    {classesList.map((cls) => (
                      <option key={cls} value={cls}>{cls}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Table list */}
              <div className="overflow-x-auto border border-slate-150 rounded-xl">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-150">
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider">NISN / Username</th>
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider">Nama Lengkap</th>
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider">Rombel Kelas</th>
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider">Jenis Kelamin</th>
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider">Status Keaktifan</th>
                      <th className="p-3 font-semibold text-[10px] uppercase font-mono tracking-wider text-center">Aksi Operasi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredStudents.map((s) => (
                      <tr key={s.id} className="hover:bg-slate-50/55 transition-colors">
                        <td className="p-3 font-mono font-bold text-slate-700">{s.nisn}</td>
                        <td className="p-3 font-semibold text-slate-900">{s.name}</td>
                        <td className="p-3 text-slate-600 font-mono">{s.kelas}</td>
                        <td className="p-3 text-slate-500">{s.gender}</td>
                        <td className="p-3">
                          <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-bold ${
                            s.status === 'Aktif' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-red-50 text-red-600 border border-red-200'
                          }`}>
                            {s.status}
                          </span>
                        </td>
                        <td className="p-3 flex justify-center items-center gap-2">
                          <button
                            onClick={() => handleOpenEditStudent(s)}
                            className="p-1 px-2 border border-slate-200 bg-white hover:bg-slate-100 rounded text-[10px] font-bold text-slate-700 flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            <Edit3 className="h-3 w-3 text-indigo-600" />
                            Ubah
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Apakah Anda yakin ingin menghapus siswa: ${s.name}?`)) {
                                deleteStudent(s.id);
                              }
                            }}
                            className="p-1 px-2 border border-red-200 bg-white hover:bg-red-50 rounded text-[10px] font-bold text-red-600 flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="h-3 w-3" />
                            Hapus
                          </button>
                        </td>
                      </tr>
                    ))}
                    {filteredStudents.length === 0 && (
                      <tr>
                        <td colSpan={6} className="text-center p-12 text-slate-400">
                          Peserta didik tidak ditemukan sesuai filter.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: ATTENDANCE OVERVIEW & RECORD GURU */}
          {activeTab === 'absen' && (
            <div className="space-y-6" id="view-absen">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">Sirkulasi Absensi & Kehadiran Harian</h3>
                <p className="text-xs text-slate-500">Pantau kehadiran siswa atau lakukan pencatatan absen berkala untuk para dewan pimpinan guru.</p>
              </div>

              {/* Grid split: Guru and Siswa Absen overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left panel: Record / View teacher attendance */}
                <div className="p-5 bg-white rounded-xl border border-slate-200 space-y-4">
                  <div className="border-b border-slate-100 pb-2">
                    <h4 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                      <UserCheck2 className="h-4 w-4 text-indigo-600" />
                      Pencatatan Absen Guru Harapan Bangsa
                    </h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">Admin merekam kehadiran dewan guru utama harian.</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] font-bold text-slate-500 font-mono">TANGGAL ABSENSI:</label>
                      <input 
                        type="date"
                        value={absenDate}
                        onChange={(e) => setAbsenDate(e.target.value)}
                        className="bg-slate-50 px-2.5 py-1 text-xs border border-slate-200 rounded-lg outline-none font-mono"
                      />
                    </div>

                    <div className="space-y-2 max-h-[190px] overflow-y-auto pr-1">
                      {teachers.map(t => {
                        const activeStatus = selectedTeachersAbsen[t.nip] || 'Hadir';
                        return (
                          <div key={t.id} className="flex items-center justify-between text-xs p-2 bg-slate-50/50 hover:bg-slate-50 rounded-lg">
                            <div className="font-medium text-slate-800 min-w-0 flex-1 truncate pr-1">
                              {t.name.split(',')[0]}
                            </div>
                            
                            <div className="flex gap-1">
                              {(['Hadir', 'Sakit', 'Izin', 'Alpa'] as const).map(st => (
                                <button
                                  key={st}
                                  onClick={() => handleTeacherAbsenStatusChange(t.nip, st)}
                                  className={`px-1.5 py-0.5 rounded text-[9px] font-bold cursor-pointer transition-colors ${
                                    activeStatus === st 
                                      ? st === 'Hadir' ? 'bg-emerald-600 text-white' :
                                        st === 'Sakit' ? 'bg-indigo-600 text-white' :
                                        st === 'Izin' ? 'bg-yellow-600 text-white' : 
                                        'bg-rose-600 text-white'
                                      : 'bg-white hover:bg-slate-200 text-slate-600 border border-slate-200'
                                  }`}
                                >
                                  {st[0]}
                                </button>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <button
                      onClick={handleSaveTeachersAbsen}
                      className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-850 text-xs text-white font-bold rounded-lg cursor-pointer transition-all mt-2 shadow-md shadow-indigo-600/15"
                    >
                      Posting Absen Dewan Guru
                    </button>
                  </div>
                </div>

                {/* Right panel: Absen statistics overview */}
                <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-4">
                  <div className="border-b border-slate-100 pb-2">
                    <h4 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-emerald-600" />
                      Arsip Log Rekaman Absensi
                    </h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">Melihat rekap log absensi global yang tercatat di database.</p>
                  </div>

                  <div className="space-y-2 max-h-[290px] overflow-y-auto pr-1 text-xs">
                    {attendance.slice().reverse().map(a => {
                      const matchedName = a.role === 'guru' 
                        ? teachers.find(t => t.nip === a.targetId)?.name 
                        : students.find(s => s.nisn === a.targetId)?.name;

                      return (
                        <div key={a.id} className="flex items-center justify-between p-2 bg-white rounded-lg border border-slate-150">
                          <div>
                            <p className="font-semibold text-slate-900">{matchedName || 'Tanpa Identitas'}</p>
                            <p className="text-[9px] text-slate-400 font-mono uppercase tracking-wider">{a.role} • ID: {a.targetId}</p>
                          </div>
                          <div className="text-right flex items-center gap-2">
                            <span className="text-[10px] text-slate-500 font-mono">{a.date}</span>
                            <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-bold ${
                              a.status === 'Hadir' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                              a.status === 'Sakit' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' :
                              a.status === 'Izin' ? 'bg-yellow-50 text-yellow-700 border border-yellow-250' :
                              'bg-rose-50 text-rose-700 border border-rose-250'
                            }`}>
                              {a.status}
                            </span>
                          </div>
                        </div>
                      );
                    })}

                    {attendance.length === 0 && (
                      <p className="text-center py-12 text-slate-400">Belum ada absen harian yang disubmit.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: KELOLA PENGUMUMAN LANDING PAGE */}
          {activeTab === 'pengumuman' && (
            <div className="space-y-4" id="view-announcements-crud">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 font-sans">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">Panel Pengumuman Hubungan Masyarakat</h3>
                  <p className="text-xs text-slate-500">Setiap pengumuman yang ditambahkan/diedit di bawah ini akan langsung tampil secara real-time pada beranda profil sekolah luar.</p>
                </div>
                <button
                  onClick={handleOpenAddAnnouncement}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 font-bold text-xs text-white rounded-lg flex items-center gap-1.5 cursor-pointer shadow-md shadow-indigo-650/10 transition-all duration-150"
                >
                  <Plus className="h-4 w-4" />
                  Buat Berita / Memo
                </button>
              </div>

              {/* Announcement items list */}
              <div className="divide-y divide-slate-100 max-h-[450px] overflow-y-auto pr-1 space-y-3">
                {announcements.map((ann) => (
                  <div key={ann.id} className="p-4 bg-slate-50/50 rounded-xl border border-slate-150 flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div className="space-y-1.5 flex-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <span className={`inline-block px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider ${
                          ann.category === 'Penting' ? 'bg-red-50 text-red-600 border border-red-150' : 
                          ann.category === 'Akademik' ? 'bg-indigo-55 text-indigo-700 border border-indigo-200' : 
                          'bg-indigo-50 text-indigo-600 border border-indigo-150'
                        }`}>
                          {ann.category}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">{ann.date}</span>
                      </div>
                      <h4 className="font-bold text-slate-900 text-xs truncate leading-snug">{ann.title}</h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed max-w-2xl line-clamp-2">{ann.content}</p>
                    </div>
                    
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => handleOpenEditAnnouncement(ann)}
                        className="px-2.5 py-1 border border-slate-200 bg-white hover:bg-slate-100 rounded text-[10px] font-bold text-slate-700 flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <Edit3 className="h-3 w-3 text-indigo-600" />
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Apakah Anda yakin ingin menghapus pengumuman ini?`)) {
                            deleteAnnouncement(ann.id);
                          }
                        }}
                        className="px-2.5 py-1 border border-red-200 bg-white hover:bg-red-50 rounded text-[10px] font-bold text-red-600 flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" />
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}

                {announcements.length === 0 && (
                  <p className="text-center py-16 text-slate-400">Belum ada pengumuman humas aktif.</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* OVERLAY MODAL: TEACHER FORM */}
      {teacherModal.open && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-slate-950/45 backdrop-blur-xs font-sans">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 space-y-4 border border-slate-200 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-slate-900 text-sm">
                {teacherModal.mode === 'add' ? 'Registrasi Guru Baru' : `Modifikasi Data Guru: NIP ${tNip}`}
              </h3>
              <button onClick={() => setTeacherModal({ open: false, mode: 'add' })} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleTeacherSubmit} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px] font-mono">Nomor Induk Pegawai (NIP)</label>
                <input 
                  type="text" 
                  required
                  disabled={teacherModal.mode === 'edit'}
                  value={tNip}
                  onChange={(e) => setTNip(e.target.value.replace(/\D/g, ''))}
                  placeholder="Contoh: 1985XXXXXXXXXX"
                  className="w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 font-mono font-bold transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px] font-mono">Nama Lengkap & Gelar Akademis</label>
                <input 
                  type="text" 
                  required
                  value={tName}
                  onChange={(e) => setTName(e.target.value)}
                  placeholder="Sri Wahyuni, S.Pd., M.Hum."
                  className="w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px] font-mono">Mata Pelajaran Utama</label>
                  <input 
                    type="text" 
                    required
                    value={tSubject}
                    onChange={(e) => setTSubject(e.target.value)}
                    placeholder="Matematika / Fisika..."
                    className="w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px] font-mono">Hubungan Dinas</label>
                  <select 
                    value={tStatus}
                    onChange={(e) => setTStatus(e.target.value as 'PNS' | 'Honorer')}
                    className="w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 outline-none focus:border-indigo-500 cursor-pointer transition-all"
                  >
                    <option value="PNS">PNS (Pegawai Negeri)</option>
                    <option value="Honorer">Honorer (Non-PNS)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px] font-mono">Jenis Kelamin</label>
                  <select 
                    value={tGender}
                    onChange={(e) => setTGender(e.target.value as 'Laki-laki' | 'Perempuan')}
                    className="w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 outline-none focus:border-indigo-500 cursor-pointer transition-all"
                  >
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px] font-mono">Nomor HP</label>
                  <input 
                    type="text" 
                    value={tPhone}
                    onChange={(e) => setTPhone(e.target.value)}
                    placeholder="081XXXXXXX"
                    className="w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 font-mono transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px] font-mono">Alamat Email Resmi</label>
                <input 
                  type="email" 
                  value={tEmail}
                  onChange={(e) => setTEmail(e.target.value)}
                  placeholder="sri.wahyuni@sekolah.sch.id"
                  className="w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 font-mono transition-all"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setTeacherModal({ open: false, mode: 'add' })}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg font-bold cursor-pointer font-sans"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-805 font-bold text-white rounded-lg cursor-pointer shadow-md shadow-indigo-650/15 font-sans"
                >
                  Simpan Data
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* OVERLAY MODAL: STUDENT FORM */}
      {studentModal.open && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-slate-950/45 backdrop-blur-xs font-sans">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 space-y-4 border border-slate-200 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-slate-900 text-sm">
                {studentModal.mode === 'add' ? 'Registrasi Siswa Baru' : `Modifikasi Data Siswa: NISN ${sNisn}`}
              </h3>
              <button onClick={() => setStudentModal({ open: false, mode: 'add' })} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleStudentSubmit} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px] font-mono">Nomor Induk Siswa Nasional (NISN)</label>
                <input 
                  type="text" 
                  required
                  disabled={studentModal.mode === 'edit'}
                  value={sNisn}
                  onChange={(e) => setSNisn(e.target.value.replace(/\D/g, ''))}
                  placeholder="Contoh: 0056XXXXXX"
                  className="w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 font-mono font-bold transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px] font-mono">Nama Lengkap Siswa</label>
                <input 
                  type="text" 
                  required
                  value={sName}
                  onChange={(e) => setSName(e.target.value)}
                  placeholder="Rizky Pratama"
                  className="w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px] font-mono">Rombel Kelas</label>
                  <input 
                    type="text" 
                    required
                    value={sKelas}
                    onChange={(e) => setSKelas(e.target.value.toUpperCase())}
                    placeholder="X-IPA-1 / XI-IPS-2..."
                    className="w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 font-mono font-bold transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px] font-mono">Status Keasramaan</label>
                  <select 
                    value={sStatus}
                    onChange={(e) => setSStatus(e.target.value as 'Aktif' | 'Lulus' | 'Mutasi')}
                    className="w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 outline-none focus:border-indigo-500 font-bold cursor-pointer transition-all"
                  >
                    <option value="Aktif">Aktif Belajar</option>
                    <option value="Lulus">Telah Lulus</option>
                    <option value="Mutasi">Mutasi Keluar</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px] font-mono">Jenis Kelamin</label>
                  <select 
                    value={sGender}
                    onChange={(e) => setSGender(e.target.value as 'Laki-laki' | 'Perempuan')}
                    className="w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 outline-none focus:border-indigo-500 cursor-pointer transition-all"
                  >
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px] font-mono">Nomor HP</label>
                  <input 
                    type="text" 
                    value={sPhone}
                    onChange={(e) => setSPhone(e.target.value)}
                    placeholder="0896XXXXXXX"
                    className="w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 font-mono transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px] font-mono">Email Siswa / Orang Tua</label>
                <input 
                  type="email" 
                  value={sEmail}
                  onChange={(e) => setSEmail(e.target.value)}
                  placeholder="rizky.pratama@siswa.sch.id"
                  className="w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 font-mono transition-all"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setStudentModal({ open: false, mode: 'add' })}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg font-bold cursor-pointer font-sans"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-805 font-bold text-white rounded-lg cursor-pointer shadow-md shadow-indigo-650/15 font-sans"
                >
                  Simpan Data
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* OVERLAY MODAL: ANNOUNCEMENT FORM */}
      {announcementModal.open && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-slate-950/45 backdrop-blur-xs font-sans">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 space-y-4 border border-slate-200 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-slate-900 text-sm">
                {announcementModal.mode === 'add' ? 'Terbitkan Pengumuman Baru' : 'Amandemen Pengumuman'}
              </h3>
              <button onClick={() => setAnnouncementModal({ open: false, mode: 'add' })} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAnnouncementSubmit} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2 space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px] font-mono">Judul Pengumuman</label>
                  <input 
                    type="text" 
                    required
                    value={aTitle}
                    onChange={(e) => setATitle(e.target.value)}
                    placeholder="Pemberitahuan Ujian / Libur..."
                    className="w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 font-semibold transition-all"
                  />
                </div>
                <div className="col-span-1 space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px] font-mono">Kategori Berita</label>
                  <select 
                    value={aCategory}
                    onChange={(e) => setACategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 outline-none focus:border-indigo-500 font-bold cursor-pointer transition-all"
                  >
                    <option value="Penting">🚨 Penting</option>
                    <option value="Akademik">📚 Akademik</option>
                    <option value="Kesiswaan">🎭 Kesiswaan</option>
                    <option value="Informasi">ℹ️ Informasi</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-500 uppercase tracking-wider text-[9px] font-mono">Isi Konten Memo</label>
                <textarea 
                  rows={6}
                  required
                  value={aContent}
                  onChange={(e) => setAContent(e.target.value)}
                  placeholder="Tuliskan maklumat pengumuman di sini secara lengkap..."
                  className="w-full px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 leading-relaxed font-sans transition-all"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setAnnouncementModal({ open: false, mode: 'add' })}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg font-bold cursor-pointer font-sans"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-805 font-bold text-white rounded-lg cursor-pointer shadow-md shadow-indigo-650/15 font-sans"
                >
                  Publikasikan Berita
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
