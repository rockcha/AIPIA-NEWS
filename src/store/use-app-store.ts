import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type { NewsCategory } from '@/types/hacker-news'

type AppState = {
  selectedNewsCategory: NewsCategory
  setSelectedNewsCategory: (category: NewsCategory) => void
}

export const useAppStore = create<AppState>()(
  // Store only the selected tab in localStorage; API data stays in React Query.
  persist(
    (set) => ({
      selectedNewsCategory: 'top',
      setSelectedNewsCategory: (category) =>
        set({ selectedNewsCategory: category }),
    }),
    {
      name: 'aipia-news-store',
      partialize: (state) => ({
        selectedNewsCategory: state.selectedNewsCategory,
      }),
    },
  ),
)
