import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import type { ScoredFlight, Settings } from '@/shared/types';
import { Category, DEFAULT_SETTINGS } from '@/shared/types';
import { STORAGE_KEYS } from '@/shared/constants';

interface AppStore {
  flights: ScoredFlight[];
  selectedFlightId: string | null;
  activeCategory: Category | 'all';
  settings: Settings;
  isLoading: boolean;
  lastUpdate: number;
  error: string | null;
  region: string;

  setFlights: (flights: ScoredFlight[]) => void;
  selectFlight: (id: string | null) => void;
  setActiveCategory: (category: Category | 'all') => void;
  updateSettings: (settings: Partial<Settings>) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setRegion: (region: string) => void;
}

export const useAppStore = create<AppStore>()(subscribeWithSelector((set) => ({
  flights: [],
  selectedFlightId: null,
  activeCategory: 'all',
  settings: DEFAULT_SETTINGS,
  isLoading: false,
  lastUpdate: 0,
  error: null,
  region: 'world',

  setFlights: (flights) => set({ flights, lastUpdate: Date.now(), isLoading: false, error: null }),
  selectFlight: (id) => set({ selectedFlightId: id }),
  setActiveCategory: (category) => set({ activeCategory: category }),
  updateSettings: (partial) =>
    set((state) => {
      const newSettings = { ...state.settings, ...partial };
      chrome.storage.local.set({ [STORAGE_KEYS.SETTINGS]: newSettings });
      return { settings: newSettings };
    }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error, isLoading: false }),
  setRegion: (region) => {
    chrome.storage.local.set({ if_region: region });
    set({ region });
  },
})));

export function getFilteredFlights(flights: ScoredFlight[], category: Category | 'all'): ScoredFlight[] {
  if (category === 'all') return flights;
  return flights.filter((f) => f.categories.includes(category));
}

export async function loadPersistedState(): Promise<void> {
  try {
    const result = await chrome.storage.local.get([STORAGE_KEYS.SETTINGS, 'if_region']);
    const store = useAppStore.getState();
    if (result[STORAGE_KEYS.SETTINGS]) {
      store.updateSettings(result[STORAGE_KEYS.SETTINGS]);
    }
    if (result.if_region) {
      useAppStore.setState({ region: result.if_region });
    }
  } catch {
    // Storage may not be available
  }
}
