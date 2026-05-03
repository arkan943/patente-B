"use client";

import React, { useEffect, useState } from "react";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { ChevronLeft, BookOpen, Search } from "lucide-react";
import type { DataIndex } from "@/lib/types";

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen, activeChapterId, setActiveChapterId } =
    useAppStore();
  const [index, setIndex] = useState<DataIndex | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/data/index.json")
      .then((r) => r.json())
      .then(setIndex);
  }, []);

  if (!index) return null;

  const filteredChapters = search
    ? index.chapters.filter((ch) => {
        const q = search.toLowerCase();
        return (
          (ch as Record<string, string>).name?.toLowerCase().includes(q) ||
          ch.firstTopic.toLowerCase().includes(q) ||
          (ch as Record<string, string>).category?.toLowerCase().includes(q) ||
          String(ch.number).includes(q)
        );
      })
    : index.chapters;

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed lg:relative top-0 left-0 h-full z-50 lg:z-0",
          "w-72 bg-white border-r border-gray-200 flex flex-col",
          "transition-transform duration-200 ease-in-out",
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center gap-3 p-4 border-b border-gray-100">
          <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-sm font-semibold text-gray-900 truncate">
              Quiz Patente B
            </h1>
            <p className="text-xs text-gray-500">
              {index.totalQuestions} domande &middot; {index.totalChapters} capitoli
            </p>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-1 rounded hover:bg-gray-100 lg:hidden"
          >
            <ChevronLeft className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        {/* Search */}
        <div className="p-3">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Cerca capitolo..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-sm bg-gray-50 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
            />
          </div>
        </div>

        {/* Chapter List */}
        <nav className="flex-1 overflow-y-auto px-2 pb-4">
          <div className="space-y-0.5">
            {filteredChapters.map((ch) => {
              const chapterData = ch as Record<string, string>;
              return (
                <button
                  key={ch.id}
                  onClick={() => setActiveChapterId(ch.id)}
                  className={cn(
                    "w-full text-left px-3 py-2.5 rounded-md text-sm transition-colors",
                    "hover:bg-gray-50",
                    activeChapterId === ch.id
                      ? "bg-red-50 text-red-700"
                      : "text-gray-700"
                  )}
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className={cn(
                        "text-xs font-mono mt-0.5 flex-shrink-0 w-5 text-right",
                        activeChapterId === ch.id
                          ? "text-red-500"
                          : "text-gray-400"
                      )}
                    >
                      {ch.number}.
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={cn(
                          "truncate text-[13px] leading-tight",
                          activeChapterId === ch.id
                            ? "font-semibold"
                            : "font-medium"
                        )}
                      >
                        {chapterData.name || chapterData.firstTopic}
                      </p>
                      <div className="flex items-center gap-1.5 mt-1">
                        {chapterData.category && (
                          <span className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
                            {chapterData.category}
                          </span>
                        )}
                        <span className="text-[10px] text-gray-400">
                          {ch.questionCount} domande
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-gray-100">
          <p className="text-[10px] text-gray-400 text-center">
            Quiz Patente B &middot; Strumento didattico
          </p>
        </div>
      </aside>
    </>
  );
}
