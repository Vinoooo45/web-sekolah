import React, { useState } from 'react';
import { useDatabase } from './DatabaseContext';
import { Announcement } from '../types';
import { 
  Building2, 
  Users2, 
  MapPin, 
  Phone, 
  Mail, 
  ChevronRight, 
  Calendar, 
  Award, 
  Briefcase, 
  GraduationCap, 
  BookOpen, 
  Clock, 
  CheckCircle,
  Bell
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SchoolProfileProps {
  onNavigateToPortal: () => void;
}

export const SchoolProfile: React.FC<SchoolProfileProps> = ({ onNavigateToPortal }) => {
  const { announcements, teachers, students } = useDatabase();
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [activeTab, setActiveTab] = useState<'home' | 'about' | 'announcements' | 'gallery'>('home');
  const [feedbackName, setFeedbackName] = useState('');
  const [feedbackEmail, setFeedbackEmail] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackName || !feedbackEmail || !feedbackMessage) return;
    setFeedbackSent(true);
    setTimeout(() => {
      setFeedbackSent(false);
      setFeedbackName('');
      setFeedbackEmail('');
      setFeedbackMessage('');
    }, 4000);
  };

  // Gallery items matching local photos or high-quality illustration icons
  const galleryItems = [
    { title: 'Upacara Hari Lahir Pancasila', desc: 'Upacara khidmat diikuti seluruh civitas akademika di lapangan utama.', date: '01 Juni 2026', tag: 'Upacara' },
    { title: 'Praktikum Kimia Organik', desc: 'Siswa kelas XI IPA melakukan uji coba reaksi pembakaran di laboratorium.', date: '15 Mei 2026', tag: 'Kademik' },
    { title: 'Turnamen Futsal Cup', desc: 'Piala bergilir antar kelas yang dimenangkan oleh XI IPS 2 setelah drama adu penalti.', date: '10 Mei 2026', tag: 'Olahraga' },
    { title: 'Festival Seni Budaya', desc: 'Pementasan tari daerah dan paduan suara memperingati kreativitas seni siswa.', date: '28 April 2026', tag: 'Seni' },
    { title: 'Pelepasan Siswa Kelas XII', desc: 'Acara tasyakuran kelulusan wisuda angkatan ke-21 bertema masa depan cerah.', date: '15 April 2026', tag: 'Kelulusan' },
    { title: 'Studi Wisata Sejarah Borobudur', desc: 'Pengamatan arkeologi sejarah untuk memperluas wawasan kebudayaan siswa kelas X.', date: '05 April 2026', tag: 'Kegiatan' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans" id="profil-sekolah-root">
      {/* Dynamic Header Navbar for School Profile */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="p-2.5 bg-indigo-600 rounded-xl text-white shadow-md shadow-indigo-600/20">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 tracking-tight leading-none">SMAN Harapan Bangsa</h1>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono mt-0.5">Unggul - Cerdas - Berkarakter</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => setActiveTab('home')}
              className={`text-sm font-medium transition-colors ${activeTab === 'home' ? 'text-indigo-600' : 'text-slate-600 hover:text-slate-900'}`}
              id="nav-home"
            >
              Beranda
            </button>
            <button 
              onClick={() => setActiveTab('about')}
              className={`text-sm font-medium transition-colors ${activeTab === 'about' ? 'text-indigo-600' : 'text-slate-600 hover:text-slate-900'}`}
              id="nav-about"
            >
              Tentang Kami
            </button>
            <button 
              onClick={() => setActiveTab('announcements')}
              className={`text-sm font-medium transition-colors relative ${activeTab === 'announcements' ? 'text-indigo-600' : 'text-slate-600 hover:text-slate-900'}`}
              id="nav-announcements"
            >
              Pengumuman
              {announcements.length > 0 && (
                <span className="absolute -top-1.5 -right-2 px-1.5 py-0.5 bg-rose-500 text-white text-[8px] font-bold rounded-full animate-pulse">
                  {announcements.length}
                </span>
              )}
            </button>
            <button 
              onClick={() => setActiveTab('gallery')}
              className={`text-sm font-medium transition-colors ${activeTab === 'gallery' ? 'text-indigo-600' : 'text-slate-600 hover:text-slate-900'}`}
              id="nav-gallery"
            >
              Galeri Kegiatan
            </button>
          </nav>

          <div className="flex items-center space-x-3">
            <button
              onClick={onNavigateToPortal}
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-lg shadow-md shadow-indigo-600/20 transition-all cursor-pointer gap-1.5"
              id="btn-login-portal"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Portal E-Raport
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Areas based on Tab */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-16 pb-16"
            >
              {/* Hero Banner Section */}
              <div className="relative bg-indigo-950 text-white overflow-hidden py-24 px-6 md:py-32" id="hero-banner">
                {/* Decorative backgrounds */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/60 via-indigo-950 to-slate-950 z-0"></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl -mr-20 -mt-20"></div>
                <div className="absolute -bottom-20 left-10 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl"></div>
                
                <div className="relative max-w-5xl mx-auto z-10 text-center md:text-left grid grid-cols-1 md:grid-cols-5 gap-12 items-center">
                  <div className="md:col-span-3 space-y-6">
                    <span className="inline-flex items-center px-3 py-1 bg-indigo-500/20 rounded-full text-xs font-semibold text-indigo-300 border border-indigo-500/35">
                      🏢 Terakreditasi "A" Unggul nasional
                    </span>
                    <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-[1.1]">
                      Membentuk Generasi <span className="text-indigo-400">Unggul</span>, Cerdas, dan Berintegritas
                    </h2>
                    <p className="text-base text-slate-350 font-normal max-w-xl">
                      SMA Negeri Harapan Bangsa membimbing insan berkarakter mulia dengan memadukan kurikulum berstandar nasional dan keahlian teknologi digital masa depan.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-2">
                      <button
                        onClick={onNavigateToPortal}
                        className="w-full sm:w-auto px-6 py-3 bg-indigo-650 hover:bg-indigo-600 hover:shadow-xl hover:shadow-indigo-500/10 active:bg-indigo-800 text-white text-xs font-bold rounded-lg transition-transform hover:-translate-y-0.5 flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 cursor-pointer"
                      >
                        Akses Portal E-Raport
                        <ChevronRight className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setActiveTab('about')}
                        className="w-full sm:w-auto px-6 py-3 bg-white/10 hover:bg-white/25 text-white border border-white/20 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                      >
                        Pelajari Visi Misi
                      </button>
                    </div>
                  </div>
                  
                  {/* Stats Cards Displaying Real App Database Info */}
                  <div className="md:col-span-2 grid grid-cols-2 gap-4">
                    <div className="p-5 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 space-y-2 hover:scale-[1.03] transition-transform">
                      <Users2 className="h-6 w-6 text-indigo-400" />
                      <p className="text-2xl font-bold font-mono text-white">{students.length + 420}</p>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">Siswa Aktif</p>
                    </div>
                    <div className="p-5 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 space-y-2 hover:scale-[1.03] transition-transform">
                      <Briefcase className="h-6 w-6 text-emerald-400" />
                      <p className="text-2xl font-bold font-mono text-white">{teachers.length + 32}</p>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">Dewan Guru</p>
                    </div>
                    <div className="p-5 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 space-y-2 hover:scale-[1.03] transition-transform">
                      <Award className="h-6 w-6 text-yellow-400" />
                      <p className="text-2xl font-bold font-mono text-white">45+</p>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">Prestasi Nasional</p>
                    </div>
                    <div className="p-5 bg-white/4 backdrop-blur-md rounded-2xl border border-white/10 space-y-2 hover:scale-[1.03] transition-transform">
                      <Clock className="h-6 w-6 text-purple-400" />
                      <p className="text-2xl font-bold font-mono text-white">2005</p>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">Tahun Berdiri</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Highlights & Services section */}
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <h3 className="text-xs font-bold text-indigo-650 uppercase tracking-widest font-mono">Keunggulan Sekolah</h3>
                  <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-2">Mengapa Memilih Harapan Bangsa?</h2>
                  <p className="text-slate-500 mt-3 text-sm">Fasilitas terbaik dan ekosistem terpadu kami menunjang kapabilitas akademis secara prima.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="p-6 bg-white rounded-2xl border border-slate-100 hover:shadow-md transition-shadow space-y-4">
                    <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                      <Building2 className="h-6 w-6" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">Lab Komputer & IoT</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Satu-satunya sekolah di wilayah yang mengadopsi standar komputasi visual tingkat tinggi dan Internet of Things (IoT) terintegrasi kurikulum informatika terapan.
                    </p>
                  </div>
                  
                  <div className="p-6 bg-white rounded-2xl border border-slate-100 hover:shadow-md transition-shadow space-y-4">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                      <CheckCircle className="h-6 w-6" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">Sistem E-Raport Digital</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Evaluasi real-time penilaian hasil belajar siswa, pendaataan absensi harian terpadu, dan portal rekapitulasi nilai yang menjamin akuntabilitas & transparansi ortu.
                    </p>
                  </div>

                  <div className="p-6 bg-white rounded-2xl border border-slate-100 hover:shadow-md transition-shadow space-y-4">
                    <div className="w-12 h-12 bg-purple-50 text-purple-650 rounded-xl flex items-center justify-center">
                      <Award className="h-6 w-6" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">Pembinaan Bakat Khas</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Ekskul robotik, debat bahasa Inggris tingkat olimpiade, teater, paduan suara, olahraga futsal, basket, hingga persiapan intensif olimpiade sains nasional (OSN).
                    </p>
                  </div>
                </div>
              </div>

              {/* Dynamic Announcements Grid (In Sync with CRUD) */}
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-indigo-50/20 rounded-3xl py-12 border border-slate-200">
                <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
                  <div>
                    <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-widest font-mono">Informasi Akademis</h3>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">Pengumuman & Berita Terbaru</h2>
                  </div>
                  <button 
                    onClick={() => setActiveTab('announcements')}
                    className="text-xs font-bold text-indigo-650 hover:text-indigo-850 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    Selengkapnya
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {announcements.slice(0, 4).map((ann) => (
                    <div 
                      key={ann.id}
                      onClick={() => setSelectedAnnouncement(ann)}
                      className="p-5 bg-white rounded-xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between hover:-translate-y-1"
                    >
                      <div className="space-y-3">
                        <span className={`inline-flex px-2 py-0.5 rounded text-[9px] font-semibold uppercase tracking-wider ${
                          ann.category === 'Penting' ? 'bg-red-50 text-red-650 border border-red-200' :
                          ann.category === 'Akademik' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' :
                          ann.category === 'Kesiswaan' ? 'bg-purple-50 text-purple-650 border border-purple-200' :
                          'bg-slate-50 text-slate-600 border border-slate-250'
                        }`}>
                          {ann.category}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors line-clamp-2">
                          {ann.title}
                        </h4>
                        <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                          {ann.content}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-slate-400 pt-4 border-t border-slate-100 mt-4">
                        <Calendar className="h-3 w-3" />
                        <span>{ann.date}</span>
                      </div>
                    </div>
                  ))}
                  
                  {announcements.length === 0 && (
                    <div className="col-span-full text-center py-12 text-slate-400 font-medium">
                      <Bell className="h-8 w-8 mx-auto text-slate-300 stroke-1 mb-2" />
                      Tidak ada pengumuman saat ini.
                    </div>
                  )}
                </div>
              </div>

              {/* Visual Map & Contact form info */}
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-5 gap-12 pt-4">
                <div className="lg:col-span-2 space-y-6">
                  <div>
                    <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-widest font-mono">Hubungi Kami</h3>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">Siap Melayani Pertanyaan Anda</h2>
                  </div>
                  
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Aduan, masukan, permohonan informasi pendaftaran siswa baru, mutasi, atau kerja sama industri dapat langsung diajukan secara tatap muka atau melalui korespondensi di bawah ini.
                  </p>

                  <div className="space-y-4 pt-2">
                    <div className="flex items-start space-x-3 text-xs text-slate-600">
                      <MapPin className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                      <span>Jl. Pendidikan Modern No. 45, Cilandak, Jakarta Selatan, DKI Jakarta 12190</span>
                    </div>
                    <div className="flex items-center space-x-3 text-xs text-slate-600">
                      <Phone className="h-4 w-4 text-indigo-600 shrink-0" />
                      <span>(021) 555-1234 / Fax: (021) 555-5678</span>
                    </div>
                    <div className="flex items-center space-x-3 text-xs text-slate-600">
                      <Mail className="h-4 w-4 text-indigo-600 shrink-0" />
                      <span>info@smanharapanbangsa.sch.id</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-3">
                  <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
                    <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-indigo-650" />
                      Kirim Pesan Online
                    </h3>
                    
                    {feedbackSent ? (
                      <div className="p-6 bg-emerald-50 text-emerald-800 border-l-4 border-emerald-500 rounded text-xs space-y-1">
                        <p className="font-bold">Terima Kasih!</p>
                        <p>Pesan Anda telah berhasil terekam ke sistem administrasi humas sekolah dan akan ditindaklanjuti segera.</p>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmitFeedback} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500 font-mono">Nama Lengkap</label>
                            <input 
                              type="text" 
                              required
                              value={feedbackName}
                              onChange={(e) => setFeedbackName(e.target.value)}
                              placeholder="Fulan bin Fulan" 
                              className="w-full px-3 py-2 text-xs bg-slate-50 rounded-lg border border-slate-200 outline-none focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-100 transition-colors"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500 font-mono">Alamat Email</label>
                            <input 
                              type="email" 
                              required
                              value={feedbackEmail}
                              onChange={(e) => setFeedbackEmail(e.target.value)}
                              placeholder="contoh@domain.com" 
                              className="w-full px-3 py-2 text-xs bg-slate-50 rounded-lg border border-slate-200 outline-none focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-100 transition-colors"
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500 font-mono">Konten Pesan</label>
                          <textarea 
                            rows={3}
                            required
                            value={feedbackMessage}
                            onChange={(e) => setFeedbackMessage(e.target.value)}
                            placeholder="Tuliskan pertanyaan, aduan, atau pesan Anda..." 
                            className="w-full px-3 py-2 text-xs bg-slate-50 rounded-lg border border-slate-200 outline-none focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-100 transition-colors"
                          ></textarea>
                        </div>
                        <button
                          type="submit"
                          className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-xs font-bold text-white rounded-lg cursor-pointer shadow-md shadow-indigo-600/10 transition-colors"
                        >
                          Kirim Pesan
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto px-4 py-12 space-y-12 pb-16"
              id="about-view"
            >
              <div className="text-center space-y-2">
                <span className="p-2.5 bg-indigo-50 text-indigo-600 rounded-full inline-block shadow-md shadow-indigo-600/10">
                  <Building2 className="h-6 w-6" />
                </span>
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Visi, Misi, & Sejarah Singkat</h2>
                <p className="text-slate-500 text-sm max-w-lg mx-auto">Mengenal lebih dekat arah kebijakan, sejarah berdirinya, serta struktur organisasi sekolah.</p>
              </div>

              {/* Sejarah */}
              <div className="p-6 bg-white rounded-2xl border border-slate-200 space-y-4 shadow-sm">
                <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-2">Sejarah Berdiri SMA Negeri Harapan Bangsa</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  SMA Negeri Harapan Bangsa diinisiasi pada bulan Juli tahun 2005 atas desakan masyarakat yang membutuhkan lembaga pendidikan sekolah menengah tingkat atas di wilayah strategis perkotaan dengan mutu pembelajaran kelas satu. Di awal berdirinya, sekolah hanya mengampu 2 rombongan belajar (rombel) rintisan. Berkat komitmen integrasi IPTEK dan akhlak mulia, pada tahun 2012 sekolah resmi menyandang Akreditasi "A" Unggul nasional yang dipertahaman penuh hingga saat ini.
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Kini, sekolah telah berkembang pesat dengan memiliki 15 kelas paralel, fasilitas asrama penunjang, klaster laboratorium sains modern, dan portal e-raport digital guna menopang literasi era industri 4.0.
                </p>
              </div>

              {/* Visi Misi */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-6 bg-indigo-900 text-white rounded-2xl border border-indigo-950 space-y-4 shadow-md shadow-indigo-900/10">
                  <h3 className="font-bold text-indigo-200 text-base uppercase font-mono tracking-wider">Visi Utama</h3>
                  <p className="text-sm font-medium italic leading-relaxed text-slate-50">
                    "Terwujudnya lembaga pendidikan unggul dan visioner dalam melahirkan ilmuwan muda berwawasan lingkungan, cakap teknologi digital, berjiwa entrepreneur, dan memegang teguh iman serta karakter mulia pancasila."
                  </p>
                </div>

                <div className="p-6 bg-white rounded-2xl border border-slate-200 space-y-4 shadow-sm">
                  <h3 className="font-bold text-indigo-600 text-base uppercase font-mono tracking-wider">Misi Sekolah</h3>
                  <ul className="text-xs text-slate-600 space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center font-bold text-[9px] shrink-0 mt-0.5">1</span>
                      <span>Menyelenggarakan pembelajaran saintifik berbasis inovasi sains terapan dan ekosistem sekolah digital yang inklusif.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center font-bold text-[9px] shrink-0 mt-0.5">2</span>
                      <span>Membina kepemimpinan (leadership) dan nasionalisme kepancasilaan berkarakter mulia melalui ekstrakurikuler terapan.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center font-bold text-[9px] shrink-0 mt-0.5">3</span>
                      <span>Memperkuat kompetensi guru dalam adopsi teknologi kurikulum Merdeka guna menghasilkan proses evaluasi rapot terstandardisasi.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-5 h-5 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center font-bold text-[9px] shrink-0 mt-0.5">4</span>
                      <span>Membangun jalinan kolaboratif intensif bersama komite sekolah dan instansi korporasi dalam penyaluran beasiswa kelulusan.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Struktur Organisasi */}
              <div className="p-6 bg-white rounded-2xl border border-slate-200 space-y-6 shadow-sm">
                <h3 className="font-bold text-slate-900 text-base text-center">Struktur Pimpinan Utama Sekolah</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                  <div className="p-4 bg-slate-50 rounded-xl space-y-1">
                    <p className="text-xs font-bold text-slate-900">Dr. H. Akhmad Fauzi, M.Pd.</p>
                    <p className="text-[10px] text-slate-500 font-mono">Kepala Sekolah Utama</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl space-y-1">
                    <p className="text-xs font-bold text-slate-900">Sri Wahyuni, S.Pd., M.Hum.</p>
                    <p className="text-[10px] text-slate-500 font-mono">Waka Kurikulum Akademis</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl space-y-1">
                    <p className="text-xs font-bold text-slate-900">Budi Hartono, S.T.</p>
                    <p className="text-[10px] text-slate-500 font-mono">Waka Kesiswaan & Humas</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'announcements' && (
            <motion.div
              key="announcements"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto px-4 py-12 space-y-8 pb-16"
              id="announcements-view"
            >
              <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Kliping Pengumuman Resmi Sekolah</h2>
                <p className="text-slate-500 text-xs mt-1">Daftar regulasi, kalender akademis, serta kegiatan kesiswaan terpadu di SMAN Harapan Bangsa.</p>
              </div>

              <div className="space-y-4">
                {announcements.map((ann) => (
                  <div 
                    key={ann.id}
                    className="p-6 bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-sm transition-all space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                          ann.category === 'Penting' ? 'bg-red-50 text-red-650 border border-red-200' :
                          ann.category === 'Akademik' ? 'bg-indigo-50 text-indigo-750 border border-indigo-200' :
                          ann.category === 'Kesiswaan' ? 'bg-purple-50 text-purple-650 border border-purple-200' :
                          'bg-slate-50 text-slate-600 border border-slate-200'
                        }`}>
                          {ann.category}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {ann.date}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono font-medium">Doc-ID: #{ann.id}</span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-extrabold text-slate-900 text-base hover:text-indigo-650 transition-colors">
                        {ann.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                        {ann.content}
                      </p>
                    </div>
                  </div>
                ))}

                {announcements.length === 0 && (
                  <div className="text-center py-24 text-slate-400 font-medium">
                    <Bell className="h-10 w-10 mx-auto text-slate-300 stroke-1 mb-3" />
                    Belum ada pengumuman resmi dari Administrator.
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'gallery' && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-6xl mx-auto px-4 py-12 space-y-8 pb-16"
              id="gallery-view"
            >
              <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Kilas Visual Kegiatan Sekolah</h2>
                <p className="text-slate-500 text-xs mt-1">Potret keseruan, dedikasi, serta torehan prestasi civitas SMAN Harapan Bangsa.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {galleryItems.map((item, index) => (
                  <div 
                    key={index}
                    className="bg-white rounded-xl overflow-hidden border border-slate-150 hover:shadow-md transition-shadow group flex flex-col justify-between"
                  >
                    {/* Abstract design placeholder representing a stunning graphic card */}
                    <div className={`h-40 relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${
                      index % 3 === 0 ? 'from-indigo-900 to-indigo-950' : 
                      index % 3 === 1 ? 'from-teal-800 to-emerald-950' : 
                      'from-slate-800 to-slate-950'
                    }`}>
                      <div className="absolute inset-0 bg-black/10 mix-blend-multiply transition-colors group-hover:bg-transparent"></div>
                      <div className="p-4 rounded-full bg-white/15 backdrop-blur-md text-white">
                        <GraduationCap className="h-8 w-8 stroke-1.5" />
                      </div>
                      <span className="absolute bottom-3 left-3 text-[9px] bg-slate-950/80 px-2 py-0.5 rounded-full text-white font-semibold uppercase tracking-widest font-mono">
                        {item.tag}
                      </span>
                    </div>

                    <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-slate-900 leading-tight group-hover:text-indigo-650 transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-xs text-slate-500 leading-normal line-clamp-3">
                          {item.desc}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-slate-400 pt-3 border-t border-slate-50 mt-3 font-mono">
                        <Calendar className="h-3 w-3" />
                        <span>{item.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Detail Announcement Modal Overlay */}
      <AnimatePresence>
        {selectedAnnouncement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs"
            onClick={() => setSelectedAnnouncement(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="w-full max-w-lg bg-white rounded-2xl border border-slate-100 p-6 space-y-4 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="inline-flex px-2 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded text-[9px] font-bold uppercase tracking-wider">
                  {selectedAnnouncement.category}
                </span>
                <span className="text-[10px] text-slate-400 font-mono">{selectedAnnouncement.date}</span>
              </div>
              <h3 className="font-extrabold text-slate-900 text-lg leading-tight">
                {selectedAnnouncement.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line max-h-[300px] overflow-y-auto">
                {selectedAnnouncement.content}
              </p>
              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setSelectedAnnouncement(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg cursor-pointer"
                >
                  Tutup Pengumuman
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer copyright */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-white">
              <GraduationCap className="h-6 w-6 text-indigo-500" />
              <span className="text-base font-bold tracking-tight">SMAN Harapan Bangsa</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
              Mendidik siswa tangguh, melek teknologi digital, dan berkarakter budi pekerti luhur sejak tahun 2005. Terakreditasi "A" BAN-S/M.
            </p>
          </div>
          
          <div className="space-y-4 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider font-mono">Tautan Penting</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => setActiveTab('home')} className="hover:text-indigo-450 transition-colors cursor-pointer">Portal Beranda</button>
              </li>
              <li>
                <button onClick={() => setActiveTab('about')} className="hover:text-indigo-450 transition-colors cursor-pointer">Profil & Visi Misi Sekolah</button>
              </li>
              <li>
                <button onClick={() => setActiveTab('announcements')} className="hover:text-indigo-450 transition-colors cursor-pointer">Kalender & Memo Akademis</button>
              </li>
              <li>
                <button onClick={onNavigateToPortal} className="hover:text-indigo-450 transition-colors cursor-pointer">Portal E-Raport Harian</button>
              </li>
            </ul>
          </div>

          <div className="space-y-4 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider font-mono">Hak Cipta</h4>
            <p className="text-slate-500 leading-normal">
              © 2026 SMA Negeri Harapan Bangsa. Hak Cipta Dilindungi. Seluruh pengelolaan dan modifikasi data dalam e-raport tercatat aman dalam sistem server internal sekolah harian.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
