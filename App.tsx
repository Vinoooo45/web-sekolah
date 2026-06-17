/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DatabaseProvider } from './components/DatabaseContext';
import { SchoolProfile } from './components/SchoolProfile';
import { PortalERaport } from './components/PortalERaport';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentView, setCurrentView] = useState<'profile' | 'raport'>('profile');

  return (
    <DatabaseProvider>
      <div className="min-h-screen bg-slate-50 antialiased selection:bg-blue-500 selection:text-white">
        <AnimatePresence mode="wait">
          {currentView === 'profile' ? (
            <motion.div
              key="profile-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <SchoolProfile onNavigateToPortal={() => setCurrentView('raport')} />
            </motion.div>
          ) : (
            <motion.div
              key="raport-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <PortalERaport onBackToProfile={() => setCurrentView('profile')} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DatabaseProvider>
  );
}
