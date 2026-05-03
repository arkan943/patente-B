"use client";

import React from "react";
import { useAppStore } from "@/lib/store";

export default function PointerOverlay() {
  const { activeTool } = useAppStore();

  if (activeTool !== "pointer") return null;

  return (
    <div className="fixed inset-0 z-40 pointer-events-auto cursor-none">
      <div
        id="pointer-circle"
        className="fixed w-10 h-10 rounded-full border-[3px] border-red-500 bg-red-500/10 pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
        style={{
          boxShadow: "0 0 12px rgba(239, 68, 68, 0.3)",
        }}
      />
    </div>
  );
}
