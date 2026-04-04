'use client';

import { Shield } from 'lucide-react';
import { useScanStore } from '@/lib/store';
import { getSecurityRecommendations } from '@/lib/ports';

export default function SecurityPanel() {
  const { currentScan } = useScanStore();
  if (!currentScan) return null;

  const recs = getSecurityRecommendations(currentScan.results);

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-5 space-y-3">
      <div className="flex items-center gap-2">
        <Shield className="w-5 h-5 text-blue-400" />
        <h3 className="text-lg font-bold text-white">Security Recommendations</h3>
      </div>
      <ul className="space-y-2">
        {recs.map((rec, i) => (
          <li key={i} className="text-sm text-gray-300 leading-relaxed">
            {rec}
          </li>
        ))}
      </ul>
    </div>
  );
}
