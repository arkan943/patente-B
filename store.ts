import { create } from "zustand";

interface AppState {
  // Sidebar
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;

  // Navigation
  activeChapterId: number | null;
  setActiveChapterId: (id: number | null) => void;

  // Tools
  activeTool: "pointer" | "pen" | "eraser" | "highlight" | "none";
  setActiveTool: (tool: "pointer" | "pen" | "eraser" | "highlight" | "none") => void;

  // Pen color
  penColor: string;
  setPenColor: (color: string) => void;

  // Drawing
  strokes: { id: string; points: { x: number; y: number }[]; color: string; width: number }[];
  addStroke: (stroke: { id: string; points: { x: number; y: number }[]; color: string; width: number }) => void;
  clearStrokes: () => void;

  // Highlights
  highlights: { id: string; color: string }[];
  addHighlight: (highlight: { id: string; color: string }) => void;
  clearHighlights: () => void;
  clearAll: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Sidebar
  sidebarOpen: true,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

  // Navigation
  activeChapterId: null,
  setActiveChapterId: (id) => set({ activeChapterId: id }),

  // Tools
  activeTool: "none",
  setActiveTool: (tool) => set({ activeTool: tool }),

  // Pen color
  penColor: "#ef4444",
  setPenColor: (color) => set({ penColor: color }),

  // Drawing
  strokes: [],
  addStroke: (stroke) => set((state) => ({ strokes: [...state.strokes, stroke] })),
  clearStrokes: () => set({ strokes: [] }),

  // Highlights
  highlights: [],
  addHighlight: (highlight) => set((state) => ({ highlights: [...state.highlights, highlight] })),
  clearHighlights: () => set({ highlights: [] }),
  clearAll: () => set({ strokes: [], highlights: [] }),
}));
