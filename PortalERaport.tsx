import React from 'react';
import { useDatabase } from './DatabaseContext';
import { LoginPanel } from './LoginPanel';
import { AdminDashboard } from './AdminDashboard';
import { TeacherDashboard } from './TeacherDashboard';
import { StudentDashboard } from './StudentDashboard';
import { motion } from 'motion/react';

interface PortalERaportProps {
  onBackToProfile: () => void;
}

export const PortalERaport: React.FC<PortalERaportProps> = ({ onBackToProfile }) => {
  const { currentUser } = useDatabase();

  // If no user is logged in, show login panel
  if (!currentUser) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        <LoginPanel onBackToProfile={onBackToProfile} />
      </motion.div>
    );
  }

  // Route to the active role
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen bg-slate-50"
    >
      {currentUser.role === 'admin' && <AdminDashboard />}
      {currentUser.role === 'guru' && <TeacherDashboard />}
      {currentUser.role === 'siswa' && <StudentDashboard />}
    </motion.div>
  );
};
