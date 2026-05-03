"use client";

import React, { useEffect } from "react";
import Sidebar from "@/components/sidebar";
import Toolbar from "@/components/toolbar";
import ContentViewer from "@/components/content-viewer";
import CanvasOverlay from "@/components/canvas-overlay";
import PointerOverlay from "@/components/pointer-overlay";
import HighlightManager from "@/components/highlight-manager";
import { useAppStore } from "@/lib/store";

export default function Home() {
  const { setActiveTool } = useAppStore();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      switch (e.key) {
        case "1":
          setActiveTool("pointer");
          break;
        case "2":
          setActiveTool("pen");
          break;
        case "3":
          setActiveTool("eraser");
          break;
        case "4":
          setActiveTool("highlight");
          break;
        case "Escape":
          setActiveTool("none");
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setActiveTool]);

  // Pointer movement tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const circle = document.getElementById("pointer-circle");
      if (circle) {
        circle.style.left = `${e.clientX}px`;
        circle.style.top = `${e.clientY}px`;
      }
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
      <Toolbar />
      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar />
        <main className="relative flex-1 bg-white overflow-hidden">
          <ContentViewer />
          <CanvasOverlay />
          <PointerOverlay />
        </main>
      </div>
      <HighlightManager />
    </div>
  );
}
