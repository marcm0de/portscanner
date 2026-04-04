'use client';

import { Download } from 'lucide-react';
import { useScanStore } from '@/lib/store';
import { exportAsJSON, exportAsCSV } from '@/lib/scanner';

function downloadFile(content: string, filename: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function ExportButtons() {
  const { currentScan } = useScanStore();
  if (!currentScan) return null;

  const ts = new Date(currentScan.timestamp).toISOString().slice(0, 10);

  return (
    <div className="flex gap-2">
      <button
        onClick={() =>
          downloadFile(
            exportAsJSON(currentScan),
            `scan-${currentScan.target}-${ts}.json`,
            'application/json'
          )
        }
        className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
      >
        <Download className="w-4 h-4" />
        JSON
      </button>
      <button
        onClick={() =>
          downloadFile(
            exportAsCSV(currentScan),
            `scan-${currentScan.target}-${ts}.csv`,
            'text/csv'
          )
        }
        className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
      >
        <Download className="w-4 h-4" />
        CSV
      </button>
    </div>
  );
}
