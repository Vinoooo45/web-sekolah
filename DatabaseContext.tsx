import React, { createContext, useContext, useState, useEffect } from 'react';
import { Teacher, Student, Subject, Grade, Attendance, Announcement, Role } from '../types';
import {
  initialTeachers,
  initialStudents,
  initialSubjects,
  initialGrades,
  initialAttendance,
  initialAnnouncements
} from '../data/initialData';

interface AuthUser {
  username: string;
  name: string;
  role: Role;
  id: string; // NIP for teacher, NISN for student, 'admin' for admin
}

interface DatabaseContextType {
  teachers: Teacher[];
  students: Student[];
  subjects: Subject[];
  grades: Grade[];
  attendance: Attendance[];
  announcements: Announcement[];
  currentUser: AuthUser | null;
  
  // Teachers CRUD
  addTeacher: (teacher: Teacher) => void;
  updateTeacher: (teacher: Teacher) => void;
  deleteTeacher: (id: string) => void;

  // Students CRUD
  addStudent: (student: Student) => void;
  updateStudent: (student: Student) => void;
  deleteStudent: (id: string) => void;

  // Grades CRUD
  addGrade: (grade: Grade) => void;
  updateGrade: (grade: Grade) => void;
  deleteGrade: (id: string) => void;

  // Attendance CRUD
  saveAttendance: (records: Omit<Attendance, 'id'>[]) => void;
  deleteAttendance: (id: string) => void;

  // Announcements CRUD
  addAnnouncement: (ann: Announcement) => void;
  updateAnnouncement: (ann: Announcement) => void;
  deleteAnnouncement: (id: string) => void;

  // Core Auth
  login: (username: string, pass: string, role: Role) => { success: boolean; message: string };
  logout: () => void;
  
  // Reset database utilities
  resetDatabase: () => void;
}

const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);

export const useDatabase = () => {
  const context = useContext(DatabaseContext);
  if (!context) {
    throw new Error('useDatabase must be used within a DatabaseProvider');
  }
  return context;
};

export const DatabaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [grades, setGrades] = useState<Grade[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const localTeachers = localStorage.getItem('db_teachers');
    const localStudents = localStorage.getItem('db_students');
    const localSubjects = localStorage.getItem('db_subjects');
    const localGrades = localStorage.getItem('db_grades');
    const localAttendance = localStorage.getItem('db_attendance');
    const localAnnouncements = localStorage.getItem('db_announcements');
    const localUser = localStorage.getItem('db_current_user');

    if (localTeachers) setTeachers(JSON.parse(localTeachers));
    else {
      setTeachers(initialTeachers);
      localStorage.setItem('db_teachers', JSON.stringify(initialTeachers));
    }

    if (localStudents) setStudents(JSON.parse(localStudents));
    else {
      setStudents(initialStudents);
      localStorage.setItem('db_students', JSON.stringify(initialStudents));
    }

    if (localSubjects) setSubjects(JSON.parse(localSubjects));
    else {
      setSubjects(initialSubjects);
      localStorage.setItem('db_subjects', JSON.stringify(initialSubjects));
    }

    if (localGrades) setGrades(JSON.parse(localGrades));
    else {
      setGrades(initialGrades);
      localStorage.setItem('db_grades', JSON.stringify(initialGrades));
    }

    if (localAttendance) setAttendance(JSON.parse(localAttendance));
    else {
      setAttendance(initialAttendance);
      localStorage.setItem('db_attendance', JSON.stringify(initialAttendance));
    }

    if (localAnnouncements) setAnnouncements(JSON.parse(localAnnouncements));
    else {
      setAnnouncements(initialAnnouncements);
      localStorage.setItem('db_announcements', JSON.stringify(initialAnnouncements));
    }

    if (localUser) setCurrentUser(JSON.parse(localUser));
  }, []);

  // Save changes helper
  const saveToLocalStorage = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  // Teachers CRUD
  const addTeacher = (teacher: Teacher) => {
    const updated = [...teachers, teacher];
    setTeachers(updated);
    saveToLocalStorage('db_teachers', updated);
  };

  const updateTeacher = (teacher: Teacher) => {
    const updated = teachers.map((t) => (t.id === teacher.id ? teacher : t));
    setTeachers(updated);
    saveToLocalStorage('db_teachers', updated);
  };

  const deleteTeacher = (id: string) => {
    const updated = teachers.filter((t) => t.id !== id);
    setTeachers(updated);
    saveToLocalStorage('db_teachers', updated);
  };

  // Students CRUD
  const addStudent = (student: Student) => {
    const updated = [...students, student];
    setStudents(updated);
    saveToLocalStorage('db_students', updated);
  };

  const updateStudent = (student: Student) => {
    const updated = students.map((s) => (s.id === student.id ? student : s));
    setStudents(updated);
    saveToLocalStorage('db_students', updated);
  };

  const deleteStudent = (id: string) => {
    const updated = students.filter((s) => s.id !== id);
    setStudents(updated);
    saveToLocalStorage('db_students', updated);
  };

  // Grades CRUD
  const addGrade = (grade: Grade) => {
    const updated = [...grades, grade];
    setGrades(updated);
    saveToLocalStorage('db_grades', updated);
  };

  const updateGrade = (grade: Grade) => {
    const updated = grades.map((g) => (g.id === grade.id ? grade : g));
    setGrades(updated);
    saveToLocalStorage('db_grades', updated);
  };

  const deleteGrade = (id: string) => {
    const updated = grades.filter((g) => g.id !== id);
    setGrades(updated);
    saveToLocalStorage('db_grades', updated);
  };

  // Attendance bulk save
  const saveAttendance = (records: Omit<Attendance, 'id'>[]) => {
    const formattedRecords: Attendance[] = records.map((rec, i) => {
      // Avoid duplicated entries on same date + targetId + role
      const duplicateIndex = attendance.findIndex(a => 
        a.date === rec.date && a.targetId === rec.targetId && a.role === rec.role
      );
      
      return {
        id: `ATT_${Date.now()}_${i}_${Math.floor(Math.random() * 1000)}`,
        ...rec
      };
    });

    // Remove old ones matching date & targets, then insert new ones
    const targetIds = records.map(r => r.targetId);
    const date = records[0]?.date || '';
    const role = records[0]?.role || 'siswa';

    const filtered = attendance.filter(a => 
      !(a.date === date && a.role === role && targetIds.includes(a.targetId))
    );

    const updated = [...filtered, ...formattedRecords];
    setAttendance(updated);
    saveToLocalStorage('db_attendance', updated);
  };

  const deleteAttendance = (id: string) => {
    const updated = attendance.filter((a) => a.id !== id);
    setAttendance(updated);
    saveToLocalStorage('db_attendance', updated);
  };

  // Announcements CRUD
  const addAnnouncement = (ann: Announcement) => {
    const updated = [ann, ...announcements];
    setAnnouncements(updated);
    saveToLocalStorage('db_announcements', updated);
  };

  const updateAnnouncement = (ann: Announcement) => {
    const updated = announcements.map((a) => (a.id === ann.id ? ann : a));
    setAnnouncements(updated);
    saveToLocalStorage('db_announcements', updated);
  };

  const deleteAnnouncement = (id: string) => {
    const updated = announcements.filter((a) => a.id !== id);
    setAnnouncements(updated);
    saveToLocalStorage('db_announcements', updated);
  };

  // Handle Logins
  const login = (username: string, pass: string, role: Role): { success: boolean; message: string } => {
    if (role === 'admin') {
      if (username.trim().toLowerCase() === 'admin' && pass === 'admin123') {
        const user: AuthUser = {
          username: 'admin',
          name: 'Administrator Utama',
          role: 'admin',
          id: 'admin'
        };
        setCurrentUser(user);
        saveToLocalStorage('db_current_user', user);
        return { success: true, message: 'Berhasil login sebagai Administrator' };
      }
      return { success: false, message: 'Username admin atau password salah.' };
    }

    if (role === 'guru') {
      const foundTeacher = teachers.find(t => t.nip === username.trim());
      if (foundTeacher) {
        // Simple mock password for dewan guru: 'guru123' or NIP
        if (pass === 'guru123' || pass === foundTeacher.nip) {
          const user: AuthUser = {
            username: foundTeacher.nip,
            name: foundTeacher.name,
            role: 'guru',
            id: foundTeacher.nip
          };
          setCurrentUser(user);
          saveToLocalStorage('db_current_user', user);
          return { success: true, message: `Selamat datang, ${foundTeacher.name}` };
        }
        return { success: false, message: 'Password Guru salah. Gunakan "guru123".' };
      }
      return { success: false, message: `Guru dengan NIP "${username}" tidak terdaftar.` };
    }

    if (role === 'siswa') {
      const foundStudent = students.find(s => s.nisn === username.trim());
      if (foundStudent) {
        // Simple mock password for siswa: 'siswa123' or NISN
        if (pass === 'siswa123' || pass === foundStudent.nisn) {
          const user: AuthUser = {
            username: foundStudent.nisn,
            name: foundStudent.name,
            role: 'siswa',
            id: foundStudent.nisn
          };
          setCurrentUser(user);
          saveToLocalStorage('db_current_user', user);
          return { success: true, message: `Selamat datang, ${foundStudent.name}` };
        }
        return { success: false, message: 'Password Siswa salah. Gunakan "siswa123".' };
      }
      return { success: false, message: `Siswa dengan NISN "${username}" tidak terdaftar.` };
    }

    return { success: false, message: 'Peran pengguna tidak dikenal.' };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('db_current_user');
  };

  // Reset Database
  const resetDatabase = () => {
    setTeachers(initialTeachers);
    setStudents(initialStudents);
    setSubjects(initialSubjects);
    setGrades(initialGrades);
    setAttendance(initialAttendance);
    setAnnouncements(initialAnnouncements);

    saveToLocalStorage('db_teachers', initialTeachers);
    saveToLocalStorage('db_students', initialStudents);
    saveToLocalStorage('db_subjects', initialSubjects);
    saveToLocalStorage('db_grades', initialGrades);
    saveToLocalStorage('db_attendance', initialAttendance);
    saveToLocalStorage('db_announcements', initialAnnouncements);
    
    setCurrentUser(null);
    localStorage.removeItem('db_current_user');
  };

  return (
    <DatabaseContext.Provider
      value={{
        teachers,
        students,
        subjects,
        grades,
        attendance,
        announcements,
        currentUser,
        addTeacher,
        updateTeacher,
        deleteTeacher,
        addStudent,
        updateStudent,
        deleteStudent,
        addGrade,
        updateGrade,
        deleteGrade,
        saveAttendance,
        deleteAttendance,
        addAnnouncement,
        updateAnnouncement,
        deleteAnnouncement,
        login,
        logout,
        resetDatabase,
      }}
    >
      {children}
    </DatabaseContext.Provider>
  );
};
