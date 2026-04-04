import { COMMON_SCAN_PORTS, getPortInfo, PortStatus, ScanResult, ScanRecord } from './ports';

function randomStatus(): PortStatus {
  const r = Math.random();
  if (r < 0.25) return 'open';
  if (r < 0.85) return 'closed';
  return 'filtered';
}

function randomLatency(): number {
  return Math.floor(Math.random() * 200) + 5;
}

export async function mockScan(target: string): Promise<ScanRecord> {
  const start = Date.now();
  
  // Simulate scanning delay
  await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 2000));
  
  const results: ScanResult[] = COMMON_SCAN_PORTS.map(port => {
    const info = getPortInfo(port);
    const status = randomStatus();
    return {
      port,
      status,
      service: info?.service ?? 'Unknown',
      description: info?.description ?? '',
      group: info?.group ?? 'Other',
      latency: status === 'open' ? randomLatency() : undefined,
    };
  });

  results.sort((a, b) => a.port - b.port);

  return {
    id: crypto.randomUUID(),
    target,
    timestamp: Date.now(),
    results,
    duration: Date.now() - start,
  };
}

export function exportAsJSON(record: ScanRecord): string {
  return JSON.stringify(record, null, 2);
}

export function exportAsCSV(record: ScanRecord): string {
  const header = 'Port,Status,Service,Description,Group,Latency(ms)';
  const rows = record.results.map(r =>
    `${r.port},${r.status},"${r.service}","${r.description}",${r.group},${r.latency ?? ''}`
  );
  return [header, ...rows].join('\n');
}
