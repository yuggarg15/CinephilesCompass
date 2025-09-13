import { create } from 'zustand';

const useAppStore = create((set) => ({
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  searchResults:,
  setSearchResults: (results) => set({ searchResults: results }),

  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
}));

export default useAppStore;