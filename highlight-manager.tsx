"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useAppStore } from "@/lib/store";

const HIGHLIGHT_COLORS = ["#fef08a", "#bbf7d0"]; // yellow, green

export default function HighlightManager() {
  const { activeTool, highlights, addHighlight, clearHighlights } = useAppStore();
  const [colorIndex, setColorIndex] = useState(0);
  const prevHighlightCount = useRef(highlights.length);
  const contentRef = useRef<HTMLElement | null>(null);

  // Get reference to the content area
  useEffect(() => {
    contentRef.current = document.getElementById("content-area");
  }, []);

  const handleMouseUp = useCallback(() => {
    if (activeTool !== "highlight") return;

    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || !selection.rangeCount) return;

    const range = selection.getRangeAt(0);
    const contentArea = contentRef.current;
    if (!contentArea || !contentArea.contains(range.commonAncestorContainer)) {
      selection.removeAllRanges();
      return;
    }

    const color = HIGHLIGHT_COLORS[colorIndex];
    const id = `hl-${Date.now()}`;

    try {
      const mark = document.createElement("mark");
      mark.setAttribute("data-highlight-id", id);
      mark.style.backgroundColor = color;
      mark.style.borderRadius = "2px";
      mark.style.padding = "0 1px";
      mark.style.color = "inherit";

      try {
        range.surroundContents(mark);
      } catch {
        const fragment = range.extractContents();
        mark.appendChild(fragment);
        range.insertNode(mark);
      }

      addHighlight({ id, color });
    } catch {
      // Silent fail for complex selections
    }

    selection.removeAllRanges();
  }, [activeTool, colorIndex, addHighlight]);

  useEffect(() => {
    if (activeTool === "highlight") {
      document.addEventListener("mouseup", handleMouseUp);
      return () => document.removeEventListener("mouseup", handleMouseUp);
    }
  }, [activeTool, handleMouseUp]);

  // Watch for clearHighlights
  useEffect(() => {
    if (prevHighlightCount.current > 0 && highlights.length === 0) {
      const contentArea = contentRef.current;
      if (!contentArea) return;
      const marks = contentArea.querySelectorAll("mark[data-highlight-id]");
      marks.forEach((m) => {
        const parent = m.parentNode;
        if (parent) {
          while (m.firstChild) parent.insertBefore(m.firstChild, m);
          parent.removeChild(m);
          parent.normalize();
        }
      });
    }
    prevHighlightCount.current = highlights.length;
  }, [highlights]);

  return null;
}
