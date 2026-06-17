import { jsPDF } from 'jspdf';
import { Student, Teacher, Grade, Subject, Attendance } from '../types';

// Helper for CSV export (MS Excel-friendly)
export const exportGradesToExcel = (
  grades: Grade[],
  students: Student[],
  subjects: Subject[],
  subjectCode: string,
  subjectName: string
) => {
  const filteredGrades = grades.filter(g => g.subjectCode === subjectCode);
  
  // Headers
  const headers = [
    'No',
    'NISN',
    'Nama Siswa',
    'Kelas',
    'Nilai Tugas',
    'Nilai UTS',
    'Nilai UAS',
    'Nilai Akhir',
    'Nilai Huruf',
    'Catatan Guru'
  ];

  // Rows mapping
  const rows = filteredGrades.map((g, index) => {
    const student = students.find(s => s.nisn === g.studentNisn);
    return [
      (index + 1).toString(),
      g.studentNisn,
      student?.name || 'Siswa tidak ditemukan',
      student?.kelas || '-',
      g.tugas.toString(),
      g.uts.toString(),
      g.uas.toString(),
      g.finalGrade.toFixed(1),
      g.letter,
      g.comment
    ];
  });

  const csvContent = "\uFEFF" // UTF-8 BOM representation for Excel character recognition
    + headers.join(",") + "\n"
    + rows.map(row => row.map(cell => `"${cell.replace(/"/g, '""')}"`).join(",")).join("\n");

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `DAFTAR_NILAI_${subjectName.toUpperCase().replace(/\s+/g, '_')}_KELAS_X_XI.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Helper for Report Card (Raport) PDF generation
export const exportRaportToPDF = (
  student: Student,
  grades: Grade[],
  subjects: Subject[],
  attendance: Attendance[]
) => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  // Calculate stats
  const studentGrades = grades.filter(g => g.studentNisn === student.nisn);
  const studentAttendance = attendance.filter(a => a.targetId === student.nisn && a.role === 'siswa');
  
  const absentSakit = studentAttendance.filter(a => a.status === 'Sakit').length;
  const absentIzin = studentAttendance.filter(a => a.status === 'Izin').length;
  const absentAlpa = studentAttendance.filter(a => a.status === 'Alpa').length;

  // A4 dimensions: 210mm x 297mm
  let y = 15;

  // School Header
  doc.setFont('times', 'bold');
  doc.setFontSize(14);
  doc.text('PEMERINTAH PROVINSI REPUBLIK INDONESIA', 105, y, { align: 'center' });
  y += 5;
  doc.text('DINAS PENDIDIKAN DAN KEBUDAYAAN', 105, y, { align: 'center' });
  y += 6;
  doc.setFontSize(16);
  doc.text('SMA NEGERI HARAPAN BANGSA', 105, y, { align: 'center' });
  
  doc.setFont('times', 'normal');
  doc.setFontSize(10);
  y += 5;
  doc.text('Jl. Pendidikan Modern No. 45, Jakarta Selatan, DKI Jakarta 12190', 105, y, { align: 'center' });
  y += 4;
  doc.text('Telp: (021) 555-1234 | Email: info@smanharapanbangsa.sch.id | Web: smanharapanbangsa.sch.id', 105, y, { align: 'center' });
  
  // Double Line Separator
  y += 3;
  doc.setLineWidth(0.8);
  doc.line(15, y, 195, y);
  doc.setLineWidth(0.2);
  doc.line(15, y + 1.2, 195, y + 1.2);

  // Raport Title
  y += 10;
  doc.setFont('times', 'bold');
  doc.setFontSize(13);
  doc.text('LAPORAN HASIL BELAJAR PESERTA DIDIK (RAPOR)', 105, y, { align: 'center' });
  y += 8;

  // Student Profile Table Grid
  doc.setFont('times', 'normal');
  doc.setFontSize(10);
  
  const labelX = 15;
  const valX = 50;
  const rightLabelX = 115;
  const rightValX = 145;

  doc.setFont('times', 'bold');
  doc.text('Nama Peserta Didik', labelX, y);
  doc.setFont('times', 'normal');
  doc.text(`:  ${student.name}`, valX, y);

  doc.setFont('times', 'bold');
  doc.text('Kelas', rightLabelX, y);
  doc.setFont('times', 'normal');
  doc.text(`:  ${student.kelas}`, rightValX, y);

  y += 5;
  doc.setFont('times', 'bold');
  doc.text('NISN', labelX, y);
  doc.setFont('times', 'normal');
  doc.text(`:  ${student.nisn}`, valX, y);

  doc.setFont('times', 'bold');
  doc.text('Semester', rightLabelX, y);
  doc.setFont('times', 'normal');
  doc.text(`:  2 (Dua) - Genap`, rightValX, y);

  y += 5;
  doc.setFont('times', 'bold');
  doc.text('Sekolah', labelX, y);
  doc.setFont('times', 'normal');
  doc.text(`:  SMA Negeri Harapan Bangsa`, valX, y);

  doc.setFont('times', 'bold');
  doc.text('Tahun Pelajaran', rightLabelX, y);
  doc.setFont('times', 'normal');
  doc.text(`:  2025/2026`, rightValX, y);

  y += 8;

  // Table header for Grades
  const colX = [15, 25, 80, 95, 110, 125, 140, 150, 195]; // X coordinates for columns
  // No, Mata Pelajaran, KKM, Tugas, UTS, UAS, Nilai, Huruf, Capaian Kompetensi / Catatan
  
  doc.setLineWidth(0.3);
  doc.setFillColor(240, 240, 240);
  doc.rect(15, y, 180, 10, 'FD'); // Gray header background

  doc.setFont('times', 'bold');
  doc.setFontSize(9);
  doc.text('No', 19, y + 6);
  doc.text('Mata Pelajaran', 30, y + 6);
  doc.text('KKM', 83, y + 6);
  doc.text('Tugas', 98, y + 6);
  doc.text('UTS', 114, y + 6);
  doc.text('UAS', 129, y + 6);
  doc.text('Akhir', 142, y + 6);
  doc.text('Huruf', 151, y + 6);
  doc.text('Catatan Kompetensi', 161, y + 6);

  // Line under header
  doc.line(15, y + 10, 195, y + 10);
  
  let rowY = y + 10;
  doc.setFont('times', 'normal');

  subjects.forEach((subj, i) => {
    const grade = studentGrades.find(g => g.subjectCode === subj.code);
    
    // Draw cells
    doc.text((i + 1).toString(), 19, rowY + 6);
    doc.text(subj.name, 27, rowY + 6);
    doc.text(subj.kkm.toString(), 85, rowY + 6);
    
    if (grade) {
      doc.text(grade.tugas.toString(), 100, rowY + 6);
      doc.text(grade.uts.toString(), 115, rowY + 6);
      doc.text(grade.uas.toString(), 130, rowY + 6);
      doc.text(grade.finalGrade.toFixed(0), 143, rowY + 6);
      doc.text(grade.letter, 153, rowY + 6);
      
      // Wrap note to fit box (width is and margins)
      const splitCheck = doc.splitTextToSize(grade.comment || '-', 38);
      doc.text(splitCheck, 159, rowY + 4);
    } else {
      doc.text('-', 100, rowY + 6);
      doc.text('-', 115, rowY + 6);
      doc.text('-', 130, rowY + 6);
      doc.text('-', 143, rowY + 6);
      doc.text('-', 153, rowY + 6);
      doc.text('-', 159, rowY + 6);
    }

    // Border lines
    doc.line(15, rowY + 8, 195, rowY + 8);
    rowY += 8;
  });

  // Vertical border lines for grade table
  doc.line(15, y, 15, rowY); // leftmost
  doc.line(24, y, 24, rowY); // no separation
  doc.line(80, y, 80, rowY); // mapel/kkm separation
  doc.line(92, y, 92, rowY); // kkm/tugas
  doc.line(108, y, 108, rowY); // tugas/uts
  doc.line(122, y, 122, rowY); // uts/uas
  doc.line(136, y, 136, rowY); // uas/final
  doc.line(148, y, 148, rowY); // final/letter
  doc.line(158, y, 158, rowY); // letter/comment
  doc.line(195, y, 195, rowY); // rightmost

  rowY += 6;

  // Attendance Statistics Table
  doc.setFont('times', 'bold');
  doc.setFontSize(10);
  doc.text('KETIDAKHADIRAN (ABSENSI)', 15, rowY);
  rowY += 3;

  doc.setLineWidth(0.2);
  doc.rect(15, rowY, 80, 20); // Border frame
  doc.line(15, rowY + 6, 95, rowY + 6); // Inner horizontal line
  doc.line(65, rowY, 65, rowY + 20); // Inner vertical divider

  doc.setFontSize(9);
  doc.text('Alasan Ketidakhadiran', 18, rowY + 4.5);
  doc.text('Jumlah Hari', 68, rowY + 4.5);

  doc.setFont('times', 'normal');
  doc.text('1. Sakit (S)', 18, rowY + 11);
  doc.text(`${absentSakit} hari`, 68, rowY + 11);

  doc.text('2. Izin (I)', 18, rowY + 15);
  doc.text(`${absentIzin} hari`, 68, rowY + 15);

  doc.text('3. Tanpa Keterangan (A)', 18, rowY + 19);
  doc.text(`${absentAlpa} hari`, 68, rowY + 19);

  // Extracurricular or Academic Remarks
  doc.rect(100, rowY - 3, 95, 23);
  doc.setFont('times', 'bold');
  doc.text('CATATAN WALI KELAS:', 103, rowY + 1.5);
  doc.setFont('times', 'normal');
  doc.setFontSize(8);
  
  const averageGrade = studentGrades.length > 0 
    ? studentGrades.reduce((acc, curr) => acc + curr.finalGrade, 0) / studentGrades.length 
    : 0;

  let advice = 'Pertahankan prestasi akademik yang luar biasa ini. Teruslah bersemangat belajar dan menginspirasi teman-teman kelas!';
  if (averageGrade < 75) {
    advice = 'Perlu bimbingan ekstra untuk materi kuantitatif terutama Matematika dan Fisika. Luangkan waktu khusus untuk belajar mandiri.';
  } else if (averageGrade < 85) {
    advice = 'Prestasi secara keseluruhan sudah sangat baik. Fokus tingkatkan kedisiplinan dan literasi menjelang ujian nasional.';
  }

  const adviceText = doc.splitTextToSize(advice, 90);
  doc.text(adviceText, 103, rowY + 7);

  rowY += 28;

  // Signatures Area
  doc.setFont('times', 'normal');
  doc.setFontSize(10);
  doc.text('Mengetahui,', 15, rowY);
  doc.text('Jakarta, 20 Juni 2026', 145, rowY);
  rowY += 5;
  doc.text('Orang Tua / Wali Siswa,', 15, rowY);
  doc.text('Wali Kelas,', 145, rowY);
  
  rowY += 20;
  doc.line(15, rowY, 55, rowY); // parental signature line
  doc.setFont('times', 'bold');
  doc.text('Sri Wahyuni, S.Pd.', 145, rowY); // Teacher name
  doc.line(145, rowY + 0.5, 185, rowY + 0.5); // Teacher line
  doc.setFont('times', 'normal');
  doc.text('NIP. 198509232010122004', 145, rowY + 4.5);

  rowY += 10;
  doc.setFont('times', 'normal');
  doc.text('Menyetujui,', 105, rowY, { align: 'center' });
  rowY += 4;
  doc.text('Kepala SMA Negeri Harapan Bangsa,', 105, rowY, { align: 'center' });
  y += 5;
  
  rowY += 18;
  doc.setFont('times', 'bold');
  doc.text('Dr. H. Akhmad Fauzi, M.Pd.', 105, rowY, { align: 'center' });
  doc.line(75, rowY + 0.5, 135, rowY + 0.5);
  doc.setFont('times', 'normal');
  doc.text('NIP. 198104122005011002', 105, rowY + 4.5, { align: 'center' });

  // Save the report
  doc.save(`RAPORT_SISWA_${student.nisn}_${student.name.toUpperCase().replace(/\s+/g, '_')}.pdf`);
};
