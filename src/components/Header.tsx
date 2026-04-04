'use client';

import { Radar, Moon, Sun, History, BookOpen, ScanLine } from 'lucide-react';
import { useScanStore } from '@/lib/store';

export default function Header() {
  const { darkMode, toggleDarkMode, activeTab, setActiveTab } = useScanStore();

  const tabs = [
    { id: 'scanner' as const, label: 'Scanner', icon: ScanLine },
    { id: 'history' as const, label: 'History', icon: History },
    { id: 'reference' as const, label: 'Reference', icon: BookOpen },
  ];

  return (
    <header className="border-b border-white/10 bg-white/5 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
              <Radar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">PortScanner</h1>
              <p className="text-xs text-gray-400">Visual Network Port Analysis</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <nav className="flex bg-white/5 rounded-lg p-1 mr-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </nav>

            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              title="Toggle theme"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
