import { create } from 'zustand';

interface UIStore {
  isDarkMode: boolean;
  isSidebarOpen: boolean;
  searchQuery: string;
  
  setDarkMode: (isDark: boolean) => void;
  toggleDarkMode: () => void;
  setSidebarOpen: (isOpen: boolean) => void;
  toggleSidebar: () => void;
  setSearchQuery: (query: string) => void;
}

export const useUIStore = create<UIStore>((set) => ({
  isDarkMode: false,
  isSidebarOpen: true,
  searchQuery: '',
  
  setDarkMode: (isDark) => set({ isDarkMode: isDark }),
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
  setSidebarOpen: (isOpen) => set({ isSidebarOpen: isOpen }),
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  setSearchQuery: (query) => set({ searchQuery: query }),
}));
