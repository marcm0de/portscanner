import { create } from 'zustand';
import { ScanRecord } from './ports';

interface ScanStore {
  history: ScanRecord[];
  currentScan: ScanRecord | null;
  isScanning: boolean;
  darkMode: boolean;
  activeTab: 'scanner' | 'history' | 'reference';
  setCurrentScan: (scan: ScanRecord | null) => void;
  addToHistory: (scan: ScanRecord) => void;
  setIsScanning: (val: boolean) => void;
  toggleDarkMode: () => void;
  setActiveTab: (tab: 'scanner' | 'history' | 'reference') => void;
  clearHistory: () => void;
}

export const useScanStore = create<ScanStore>((set) => ({
  history: [],
  currentScan: null,
  isScanning: false,
  darkMode: true,
  activeTab: 'scanner',
  setCurrentScan: (scan) => set({ currentScan: scan }),
  addToHistory: (scan) =>
    set((state) => ({
      history: [scan, ...state.history].slice(0, 10),
    })),
  setIsScanning: (val) => set({ isScanning: val }),
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
  setActiveTab: (tab) => set({ activeTab: tab }),
  clearHistory: () => set({ history: [] }),
}));
