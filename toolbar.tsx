"use client";

import React from "react";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import {
  Menu,
  MousePointer2,
  Pen,
  Eraser,
  Highlighter,
  Trash2,
} from "lucide-react";

const tools = [
  {
    id: "pointer" as const,
    label: "Puntatore",
    icon: MousePointer2,
    shortcut: "1",
  },
  {
    id: "pen" as const,
    label: "Penna",
    icon: Pen,
    shortcut: "2",
  },
  {
    id: "eraser" as const,
    label: "Gomma",
    icon: Eraser,
    shortcut: "3",
  },
  {
    id: "highlight" as const,
    label: "Evidenzia",
    icon: Highlighter,
    shortcut: "4",
  },
];

export default function Toolbar() {
  const {
    sidebarOpen,
    toggleSidebar,
    activeTool,
    setActiveTool,
    penColor,
    setPenColor,
    clearAll,
    strokes,
    highlights,
  } = useAppStore();

  const hasContent = strokes.length > 0 || highlights.length > 0;

  return (
    <header className="h-12 bg-white border-b border-gray-200 flex items-center px-3 gap-2 z-20 relative">
      {/* Sidebar toggle */}
      <button
        onClick={toggleSidebar}
        className="p-2 rounded-md hover:bg-gray-100 transition-colors"
        title="Toggle sidebar"
      >
        <Menu className="w-4 h-4 text-gray-600" />
      </button>

      <div className="w-px h-6 bg-gray-200" />

      {/* Tool buttons */}
      <div className="flex items-center gap-1">
        {tools.map((tool) => {
          const Icon = tool.icon;
          const isActive = activeTool === tool.id;
          return (
            <button
              key={tool.id}
              onClick={() => setActiveTool(isActive ? "none" : tool.id)}
              className={cn(
                "flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors",
                isActive
                  ? "bg-red-50 text-red-700 ring-1 ring-red-200"
                  : "text-gray-600 hover:bg-gray-100"
              )}
              title={`${tool.label} (${tool.shortcut})`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{tool.label}</span>
            </button>
          );
        })}
      </div>

      <div className="w-px h-6 bg-gray-200" />

      {/* Pen colors */}
      <div className="flex items-center gap-1.5">
        <span className="text-[10px] text-gray-400 uppercase tracking-wider hidden md:inline">
          Colore
        </span>
        <button
          onClick={() => setPenColor("#ef4444")}
          className={cn(
            "w-5 h-5 rounded-full border-2 transition-transform",
            penColor === "#ef4444"
              ? "border-red-300 scale-110"
              : "border-gray-200 hover:scale-105"
          )}
          style={{ backgroundColor: "#ef4444" }}
          title="Rosso"
        />
        <button
          onClick={() => setPenColor("#3b82f6")}
          className={cn(
            "w-5 h-5 rounded-full border-2 transition-transform",
            penColor === "#3b82f6"
              ? "border-blue-300 scale-110"
              : "border-gray-200 hover:scale-105"
          )}
          style={{ backgroundColor: "#3b82f6" }}
          title="Blu"
        />
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Clear all */}
      <button
        onClick={clearAll}
        disabled={!hasContent}
        className={cn(
          "flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors",
          hasContent
            ? "text-gray-600 hover:bg-red-50 hover:text-red-600"
            : "text-gray-300 cursor-not-allowed"
        )}
        title="Cancella tutto"
      >
        <Trash2 className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Cancella</span>
      </button>
    </header>
  );
}
