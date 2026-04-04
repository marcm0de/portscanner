'use client';

import { useState } from 'react';
import { BookOpen, Search } from 'lucide-react';
import { UNIQUE_PORTS, GROUP_COLORS, PortGroup } from '@/lib/ports';

export default function ReferenceTable() {
  const [search, setSearch] = useState('');
  const [filterGroup, setFilterGroup] = useState<string>('all');

  const groups = Array.from(new Set(UNIQUE_PORTS.map((p) => p.group)));

  const filtered = UNIQUE_PORTS.filter((p) => {
    const matchSearch =
      !search ||
      p.port.toString().includes(search) ||
      p.service.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchGroup = filterGroup === 'all' || p.group === filterGroup;
    return matchSearch && matchGroup;
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <BookOpen className="w-5 h-5 text-blue-400" />
        <h2 className="text-lg font-bold text-white">
          Port Reference ({UNIQUE_PORTS.length} ports)
        </h2>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ports, services..."
            className="w-full px-4 py-2 pl-9 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
        </div>
        <select
          value={filterGroup}
          onChange={(e) => setFilterGroup(e.target.value)}
          className="px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all" className="bg-gray-900">All Groups</option>
          {groups.map((g) => (
            <option key={g} value={g} className="bg-gray-900">{g}</option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-white/5 text-gray-400 text-left">
              <th className="px-4 py-3 font-semibold">Port</th>
              <th className="px-4 py-3 font-semibold">Service</th>
              <th className="px-4 py-3 font-semibold hidden sm:table-cell">Description</th>
              <th className="px-4 py-3 font-semibold">Group</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filtered.map((p) => (
              <tr key={p.port} className="hover:bg-white/5 transition-colors">
                <td className="px-4 py-2.5 font-mono font-bold text-blue-400">{p.port}</td>
                <td className="px-4 py-2.5 text-white">{p.service}</td>
                <td className="px-4 py-2.5 text-gray-400 hidden sm:table-cell">{p.description}</td>
                <td className="px-4 py-2.5">
                  <span
                    className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: `${GROUP_COLORS[p.group as PortGroup]}20`,
                      color: GROUP_COLORS[p.group as PortGroup],
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: GROUP_COLORS[p.group as PortGroup] }}
                    />
                    {p.group}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-8 text-gray-500">No ports match your search</div>
        )}
      </div>
      <p className="text-xs text-gray-500 text-right">{filtered.length} of {UNIQUE_PORTS.length} ports shown</p>
    </div>
  );
}
