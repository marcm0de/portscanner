'use client';

import { useState } from 'react';
import { Search, Loader2, Zap } from 'lucide-react';
import { useScanStore } from '@/lib/store';
import { mockScan, mockQuickScan } from '@/lib/scanner';

export default function Scanner() {
  const [target, setTarget] = useState('');
  const { isScanning, setIsScanning, setCurrentScan, addToHistory, setActiveTab } = useScanStore();

  const [scanType, setScanType] = useState<'full' | 'quick'>('full');

  const handleScan = async (type: 'full' | 'quick' = 'full') => {
    if (!target.trim() || isScanning) return;
    setIsScanning(true);
    setScanType(type);
    setActiveTab('scanner');
    try {
      const result = type === 'quick'
        ? await mockQuickScan(target.trim())
        : await mockScan(target.trim());
      setCurrentScan(result);
      addToHistory(result);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-3">
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <input
            type="text"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleScan('full')}
            placeholder="Enter hostname or IP (e.g. 192.168.1.1)"
            className="w-full px-4 py-3 pl-11 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            disabled={isScanning}
          />
          <Search className="absolute left-3.5 top-3.5 w-5 h-5 text-gray-400" />
        </div>
        <button
          onClick={() => handleScan('full')}
          disabled={isScanning || !target.trim()}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-xl font-semibold text-white transition-all flex items-center gap-2"
        >
          {isScanning && scanType === 'full' ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Scanning...
            </>
          ) : (
            'Full Scan'
          )}
        </button>
        <button
          onClick={() => handleScan('quick')}
          disabled={isScanning || !target.trim()}
          className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-xl font-semibold text-white transition-all flex items-center gap-2"
          title="Quick scan: top 10 most common ports (SSH, HTTP, HTTPS, FTP, SMTP, DNS, MySQL, RDP, HTTP Proxy, SMB)"
        >
          {isScanning && scanType === 'quick' ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Quick...
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              Quick Scan
            </>
          )}
        </button>
      </div>
      <p className="text-center text-xs text-gray-500">
        <span className="text-emerald-500">Quick Scan</span> checks the top 10 ports (SSH, HTTP, HTTPS, FTP, SMTP, DNS, MySQL, RDP, HTTP Proxy, SMB) • <span className="text-blue-400">Full Scan</span> checks 34 common ports
      </p>
    </div>
  );
}
