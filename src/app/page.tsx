'use client';

import { useScanStore } from '@/lib/store';
import Header from '@/components/Header';
import Scanner from '@/components/Scanner';
import PortMap from '@/components/PortMap';
import SecurityPanel from '@/components/SecurityPanel';
import ExportButtons from '@/components/ExportButtons';
import History from '@/components/History';
import ReferenceTable from '@/components/ReferenceTable';

export default function Home() {
  const { darkMode, activeTab, currentScan } = useScanStore();

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-950 text-white' : 'bg-gray-100 text-gray-900'}`}>
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {activeTab === 'scanner' && (
          <>
            <Scanner />
            {currentScan && (
              <div className="flex justify-end">
                <ExportButtons />
              </div>
            )}
            <PortMap />
            <SecurityPanel />
          </>
        )}

        {activeTab === 'history' && <History />}

        {activeTab === 'reference' && <ReferenceTable />}
      </main>

      <footer className="border-t border-white/10 py-4 text-center text-xs text-gray-500">
        PortScanner — Visual Network Port Analysis Tool • Mock scan results for demonstration
      </footer>
    </div>
  );
}
