import { create } from "zustand";

interface SavedStore {
  saved: number[];

  addCollege: (id: number) => void;
  removeCollege: (id: number) => void;
}

export const useCollegeStore = create<SavedStore>((set) => ({
  saved: [],

  addCollege: (id) =>
    set((state) => ({
      saved: [...state.saved, id],
    })),

  removeCollege: (id) =>
    set((state) => ({
      saved: state.saved.filter((c) => c !== id),
    })),
}));