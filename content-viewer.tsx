"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useAppStore } from "@/lib/store";
import type { Chapter } from "@/lib/types";
import { Loader2, BookOpen } from "lucide-react";

export default function ContentViewer() {
  const { activeChapterId } = useAppStore();
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeChapterId) {
      setChapter(null);
      return;
    }

    setLoading(true);
    setError(null);

    fetch(`/data/chapters/chapter-${activeChapterId}.json`)
      .then((r) => {
        if (!r.ok) throw new Error("Failed to load chapter");
        return r.json();
      })
      .then((data: Chapter) => {
        setChapter(data);
        scrollRef.current?.scrollTo(0, 0);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [activeChapterId]);

  // Track question indices globally
  let globalQuestionIndex = 0;

  return (
    <div
      ref={scrollRef}
      id="content-area"
      className="flex-1 overflow-y-auto scroll-smooth"
      style={{
        fontFamily: "'Georgia', 'Times New Roman', serif",
      }}
    >
      {loading && (
        <div className="flex items-center justify-center h-64 text-gray-400">
          <Loader2 className="w-6 h-6 animate-spin mr-2" />
          <span>Caricamento...</span>
        </div>
      )}

      {error && (
        <div className="flex items-center justify-center h-64 text-red-500">
          <p>Errore: {error}</p>
        </div>
      )}

      {!activeChapterId && !loading && (
        <div className="flex flex-col items-center justify-center h-full text-gray-400 px-8">
          <BookOpen className="w-16 h-16 mb-4 opacity-30" />
          <h2 className="text-xl font-medium mb-2 text-gray-500">
            Quiz Patente B
          </h2>
          <p className="text-center max-w-md">
            Seleziona un capitolo dalla barra laterale per iniziare a visualizzare le domande.
          </p>
        </div>
      )}

      {chapter && !loading && (
        <div className="max-w-3xl mx-auto px-6 py-8">
          {/* Chapter header */}
          <div className="mb-8 pb-4 border-b-2 border-gray-200">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">
              Capitolo {chapter.number}
            </p>
            <h2 className="text-2xl font-bold text-gray-900">
              {chapter.topics[0]?.name || ""}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {chapter.topics.length} argomenti &middot;{" "}
              {chapter.topics.reduce((sum, t) => sum + t.questions.length, 0)} domande
            </p>
          </div>

          {/* Topics */}
          {chapter.topics.map((topic, topicIdx) => (
            <section key={topicIdx} className="mb-10">
              {/* Topic header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-1 h-6 bg-red-500 rounded-full" />
                <h3 className="text-base font-semibold text-gray-800 uppercase tracking-wide">
                  {topic.name}
                </h3>
                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                  {topic.questions.length}
                </span>
              </div>

              {/* Questions */}
              <div className="space-y-3 ml-4">
                {topic.questions.map((question, qIdx) => {
                  globalQuestionIndex++;
                  const isTrue = question.answer === "VERO";
                  return (
                    <div
                      key={qIdx}
                      className="group relative pl-4 py-3 border-l-2 border-gray-100 hover:border-gray-300 transition-colors"
                    >
                      <div className="flex gap-3">
                        <span className="text-xs text-gray-400 font-mono mt-1 flex-shrink-0 w-6">
                          {question.number}.
                        </span>
                        <div className="flex-1">
                          <p className="text-[15px] leading-relaxed text-gray-800 select-text">
                            {question.text}
                          </p>
                          <div className="mt-2 flex items-center gap-2">
                            <span
                              className={`inline-block px-3 py-0.5 rounded text-xs font-bold tracking-wider ${
                                isTrue
                                  ? "bg-emerald-100 text-emerald-700"
                                  : "bg-red-100 text-red-700"
                              }`}
                            >
                              {question.answer}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
