import Head from 'next/head';
import Sidebar from './Sidebar';
import { FiMenu, FiCompass } from 'react-icons/fi';
import { useState } from 'react';
import dynamic from 'next/dynamic';

const OnboardingTour = dynamic(() => import('./OnboardingTour'), {
  ssr: false,
});

export default function DashboardLayout({ children, title = 'Dashboard' }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [sidebarExpanded, setSidebarExpanded] = useState(false);

  const openTour = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('io-tour-open'));
    }
  };

  return (
    <>
      <Head>
        <title>{title} - Instituto Organização Mentoria</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Header Superior */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 z-40 flex items-center justify-between px-6 shadow-sm">
        <div className="flex-1"></div>
        
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-lg flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-lg">I</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">
              Instituto
            </h1>
            <h2 className="text-xs text-gray-500 dark:text-gray-400 font-medium">Organizacionista</h2>
          </div>
        </div>

        <div className="flex-1 flex justify-end">
          <button
            onClick={openTour}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-emerald-600 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors font-medium text-sm"
          >
            <FiCompass size={18} />
            <span>Ver tour guiado</span>
          </button>
        </div>
      </header>

      <div className="min-h-screen bg-white dark:bg-gray-900 pt-16">
        <Sidebar 
          isOpen={isMobileMenuOpen} 
          onClose={() => setIsMobileMenuOpen(false)}
          onExpandChange={setSidebarExpanded}
        />

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden fixed top-20 left-4 z-30 p-3 bg-emerald-700 text-white rounded-xl shadow-lg hover:bg-emerald-800 transition-colors"
        >
          <FiMenu size={24} />
        </button>

        {/* Main Content */}
        <main className={`p-6 md:p-8 transition-all duration-[400ms] ease-in-out ${sidebarExpanded ? 'md:ml-64' : 'md:ml-16'}`}>
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>

        <OnboardingTour />
      </div>
    </>
  );
}

