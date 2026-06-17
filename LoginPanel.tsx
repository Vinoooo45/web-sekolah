import React, { useState } from 'react';
import { useDatabase } from './DatabaseContext';
import { Role } from '../types';
import { ShieldCheck, UserCheck, GraduationCap, Lock, ArrowLeft, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginPanelProps {
  onBackToProfile: () => void;
}

export const LoginPanel: React.FC<LoginPanelProps> = ({ onBackToProfile }) => {
  const { login, teachers, students } = useDatabase();
  const [selectedRole, setSelectedRole] = useState<Role>('siswa');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!username.trim() || !password.trim()) {
      setErrorMsg('Semua kolom wajib diisi harian.');
      return;
    }

    const res = login(username, password, selectedRole);
    if (res.success) {
      setSuccessMsg(res.message);
    } else {
      setErrorMsg(res.message);
    }
  };

  // Get sample IDs for dewan guru or siswa for helpful hint display
  const sampleTeacher = teachers[0] ? teachers[0].nip : '198104122005011002';
  const sampleStudent = students[0] ? students[0].nisn : '0056123471';

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-center py-12 px-6 lg:px-8 font-sans" id="login-container">
      <div className="absolute top-6 left-6">
        <button
          onClick={onBackToProfile}
          className="inline-flex items-center gap-1.5 px-4 py-2 hover:bg-white rounded-lg text-xs font-bold text-slate-700 border border-transparent hover:border-slate-200 transition-all cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          KEMBALI KE WEB PROFIL
        </button>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-4">
        <div className="inline-flex p-3 bg-indigo-600 text-white rounded-2xl shadow-md shadow-indigo-600/20 animate-pulse">
          <GraduationCap className="h-8 w-8" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Portal E-Raport Digital</h2>
          <p className="text-xs text-slate-500 mt-1 uppercase font-mono tracking-widest">SMAN Harapan Bangsa</p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-6 px-6 shadow-sm rounded-2xl border border-slate-150 space-y-6">
          {/* Tab Selection */}
          <div className="grid grid-cols-3 gap-1 bg-slate-50 p-1.5 rounded-xl border border-slate-100">
            <button
              type="button"
              onClick={() => {
                setSelectedRole('siswa');
                setErrorMsg('');
                setUsername('');
                setPassword('');
              }}
              className={`py-2 text-[11px] font-bold rounded-lg transition-all cursor-pointer flex flex-col items-center gap-1 ${
                selectedRole === 'siswa'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <UserCheck className="h-3.5 w-3.5" />
              Siswa
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedRole('guru');
                setErrorMsg('');
                setUsername('');
                setPassword('');
              }}
              className={`py-2 text-[11px] font-bold rounded-lg transition-all cursor-pointer flex flex-col items-center gap-1 ${
                selectedRole === 'guru'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Guru
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedRole('admin');
                setErrorMsg('');
                setUsername('');
                setPassword('');
              }}
              className={`py-2 text-[11px] font-bold rounded-lg transition-all cursor-pointer flex flex-col items-center gap-1 ${
                selectedRole === 'admin'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Lock className="h-3.5 w-3.5" />
              Admin
            </button>
          </div>

          <form className="space-y-4" onSubmit={handleLoginSubmit}>
            {errorMsg && (
              <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-xs flex items-start gap-1.5">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg text-xs font-semibold">
                {successMsg}
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono">
                {selectedRole === 'admin' ? 'Username Admin' : selectedRole === 'guru' ? 'NIP Guru' : 'NISN Siswa'}
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={selectedRole === 'admin' ? 'admin' : selectedRole === 'guru' ? sampleTeacher : sampleStudent}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-100 transition-all font-mono"
              />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono">Password</label>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-100 transition-all font-mono"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-xs font-bold text-white rounded-lg cursor-pointer shadow-md shadow-indigo-600/10 transition-colors"
            >
              Autentikasi & Masuk Portal
            </button>
          </form>

          {/* Practical Testing Help Box */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-250 space-y-2 text-[10px] text-slate-600 leading-normal">
            <p className="font-bold text-slate-800 flex items-center gap-1 font-mono uppercase tracking-wider">
              <AlertCircle className="h-3 w-3 text-indigo-600" />
              Petunjuk Demo Akun:
            </p>
            {selectedRole === 'admin' && (
              <p>
                Gunakan username <span className="font-mono bg-indigo-50 text-indigo-800 px-1.5 py-0.5 rounded font-bold">admin</span> dan password <span className="font-mono bg-indigo-50 text-indigo-800 px-1.5 py-0.5 rounded font-bold">admin123</span>.
              </p>
            )}
            {selectedRole === 'guru' && (
              <div className="space-y-1">
                <p>
                  Gunakan NIP salah satu guru, contoh: <span className="font-mono bg-indigo-50 text-indigo-800 px-1 py-0.5 rounded font-bold">{sampleTeacher}</span>
                </p>
                <p>
                  Password Guru: <span className="font-mono bg-indigo-50 text-indigo-800 px-1.5 py-0.5 rounded font-bold">guru123</span> atau NIP-nya.
                </p>
              </div>
            )}
            {selectedRole === 'siswa' && (
              <div className="space-y-1">
                <p>
                  Gunakan NISN salah satu siswa, contoh: <span className="font-mono bg-indigo-50 text-indigo-800 px-1 py-0.5 rounded font-bold">{sampleStudent}</span>
                </p>
                <p>
                  Password Siswa: <span className="font-mono bg-indigo-50 text-indigo-800 px-1.5 py-0.5 rounded font-bold">siswa123</span> atau NISN-nya.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
