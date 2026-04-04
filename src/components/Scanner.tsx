'use client';

import { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { useScanStore } from '@/lib/store';
import { mockScan } from '@/lib/scanner';

export default function Scanner() {
  const [target, setTarget] = useState('');
  const { isScanning, setIsScanning, setCurrentScan, addToHistory, setActiveTab } = useScanStore();

  const handleScan = async () => {
    if (!target.trim() || isScanning) return;
    setIsScanning(true);
    setActiveTab('scanner');
    try {
      const result = await mockScan(target.trim());
      setCurrentScan(result);
      addToHistory(result);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="flex gap-3 w-full max-w-2xl mx-auto">
      <div className="flex-1 relative">
        <input
          type="text"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleScan()}
          placeholder="Enter hostname or IP (e.g. 192.168.1.1)"
          className="w-full px-4 py-3 pl-11 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          disabled={isScanning}
        />
        <Search className="absolute left-3.5 top-3.5 w-5 h-5 text-gray-400" />
      </div>
      <button
        onClick={handleScan}
        disabled={isScanning || !target.trim()}
        className="px-6 py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-xl font-semibold text-white transition-all flex items-center gap-2"
      >
        {isScanning ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Scanning...
          </>
        ) : (
          'Scan'
        )}
      </button>
    </div>
  );
}
