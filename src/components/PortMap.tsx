'use client';

import { useScanStore } from '@/lib/store';
import { GROUP_COLORS, STATUS_COLORS, PortGroup, ScanResult } from '@/lib/ports';

function PortDot({ result }: { result: ScanResult }) {
  const color = STATUS_COLORS[result.status];
  return (
    <div className="group relative">
      <div
        className="w-8 h-8 rounded-md flex items-center justify-center text-[10px] font-mono font-bold cursor-pointer transition-all hover:scale-125 hover:z-10"
        style={{
          backgroundColor: `${color}20`,
          border: `2px solid ${color}`,
          color: color,
        }}
      >
        {result.port}
      </div>
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 border border-gray-700">
        <div className="font-bold">{result.service} (:{result.port})</div>
        <div className="text-gray-300">{result.description}</div>
        <div className="flex items-center gap-1 mt-1">
          <span
            className="inline-block w-2 h-2 rounded-full"
            style={{ backgroundColor: color }}
          />
          <span className="capitalize">{result.status}</span>
          {result.latency && <span className="text-gray-400 ml-1">({result.latency}ms)</span>}
        </div>
      </div>
    </div>
  );
}

function GroupSection({ group, results }: { group: PortGroup; results: ScanResult[] }) {
  const color = GROUP_COLORS[group];
  if (results.length === 0) return null;
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
        <h3 className="text-sm font-semibold text-gray-300">{group}</h3>
        <span className="text-xs text-gray-500">({results.length} ports)</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {results.map((r) => (
          <PortDot key={r.port} result={r} />
        ))}
      </div>
    </div>
  );
}

export default function PortMap() {
  const { currentScan } = useScanStore();

  if (!currentScan) {
    return (
      <div className="text-center py-20 text-gray-500">
        <div className="text-6xl mb-4">🔍</div>
        <p className="text-lg">Enter a target above and hit Scan to begin</p>
      </div>
    );
  }

  const { results } = currentScan;
  const grouped = results.reduce<Record<string, ScanResult[]>>((acc, r) => {
    (acc[r.group] = acc[r.group] || []).push(r);
    return acc;
  }, {});

  const open = results.filter((r) => r.status === 'open').length;
  const closed = results.filter((r) => r.status === 'closed').length;
  const filtered = results.filter((r) => r.status === 'filtered').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-4 justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">
            Results for <span className="text-blue-400">{currentScan.target}</span>
          </h2>
          <p className="text-sm text-gray-400">
            {results.length} ports scanned in {(currentScan.duration / 1000).toFixed(1)}s
          </p>
        </div>
        <div className="flex gap-4 text-sm">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-green-400 font-semibold">{open} Open</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-red-400 font-semibold">{closed} Closed</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="text-yellow-400 font-semibold">{filtered} Filtered</span>
          </span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {Object.entries(grouped).map(([group, groupResults]) => (
          <GroupSection key={group} group={group as PortGroup} results={groupResults} />
        ))}
      </div>
    </div>
  );
}
