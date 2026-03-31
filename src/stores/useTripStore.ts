import { create } from 'zustand';
import type { TripSummary } from '@/types/trip';

interface TripFilterState {
  searchQuery: string;
  selectedCountry: string | null;
  selectedTags: string[];
  hoveredTripId: string | null;
  selectedTripId: string | null;
  setSearchQuery: (query: string) => void;
  setSelectedCountry: (country: string | null) => void;
  toggleTag: (tag: string) => void;
  setHoveredTripId: (id: string | null) => void;
  setSelectedTripId: (id: string | null) => void;
  resetFilters: () => void;
}

export const useTripStore = create<TripFilterState>()((set) => ({
  searchQuery: '',
  selectedCountry: null,
  selectedTags: [],
  hoveredTripId: null,
  selectedTripId: null,
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedCountry: (country) => set({ selectedCountry: country }),
  toggleTag: (tag) =>
    set((s) => ({
      selectedTags: s.selectedTags.includes(tag)
        ? s.selectedTags.filter((t) => t !== tag)
        : [...s.selectedTags, tag],
    })),
  setHoveredTripId: (id) => set({ hoveredTripId: id }),
  setSelectedTripId: (id) => set({ selectedTripId: id }),
  resetFilters: () => set({ searchQuery: '', selectedCountry: null, selectedTags: [] }),
}));
