import { create } from 'zustand';
import type { GlobalUIState, ProjectCategory } from '@/types';

export const useUIStore = create<GlobalUIState>((set) => ({
  isCmdKOpen: false,
  isSearchOpen: false,
  isAIAssistantOpen: false,
  activeProjectFilter: 'All',
  setCmdKOpen: (open: boolean) => set({ isCmdKOpen: open }),
  setSearchOpen: (open: boolean) => set({ isSearchOpen: open }),
  setAIAssistantOpen: (open: boolean) => set({ isAIAssistantOpen: open }),
  setActiveProjectFilter: (filter: ProjectCategory | 'All') =>
    set({ activeProjectFilter: filter }),
}));
