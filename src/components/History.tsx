'use client';

import { Clock, Trash2 } from 'lucide-react';
import { useScanStore } from '@/lib/store';

export default function History() {
  const { history, setCurrentScan, setActiveTab, clearHistory } = useScanStore();

  if (history.length === 0) {
    return (
      <div className="text-center py-16 text-gray-500">
        <Clock className="w-12 h-12 mx-auto mb-3 opacity-50" />
        <p>No scan history yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Recent Scans ({history.length}/10)
        </h2>
        <button
          onClick={clearHistory}
          className="text-sm text-red-400 hover:text-red-300 flex items-center gap-1"
        >
          <Trash2 className="w-4 h-4" />
          Clear
        </button>
      </div>
      <div className="space-y-2">
        {history.map((scan) => {
          const open = scan.results.filter((r) => r.status === 'open').length;
          const closed = scan.results.filter((r) => r.status === 'closed').length;
          const filtered = scan.results.filter((r) => r.status === 'filtered').length;

          return (
            <button
              key={scan.id}
              onClick={() => {
                setCurrentScan(scan);
                setActiveTab('scanner');
              }}
              className="w-full text-left p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-blue-400">{scan.target}</span>
                <span className="text-xs text-gray-500">
                  {new Date(scan.timestamp).toLocaleString()}
                </span>
              </div>
              <div className="flex gap-3 mt-2 text-xs">
                <span className="text-green-400">{open} open</span>
                <span className="text-red-400">{closed} closed</span>
                <span className="text-yellow-400">{filtered} filtered</span>
                <span className="text-gray-500 ml-auto">{(scan.duration / 1000).toFixed(1)}s</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
