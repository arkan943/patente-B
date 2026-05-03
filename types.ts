export interface Question {
  id: number;
  number: number;
  text: string;
  answer: "VERO" | "FALSO" | null;
}

export interface Topic {
  name: string;
  questions: Question[];
}

export interface Chapter {
  id: number;
  number: number;
  topics: Topic[];
}

export interface ChapterIndex {
  id: number;
  number: number;
  topicCount: number;
  questionCount: number;
  firstTopic: string;
}

export interface DataIndex {
  title: string;
  totalQuestions: number;
  totalChapters: number;
  chapters: ChapterIndex[];
}

export type ToolType = "pointer" | "pen" | "eraser" | "highlight" | "none";

export interface DrawingStroke {
  id: string;
  points: { x: number; y: number }[];
  color: string;
  width: number;
}

export interface HighlightRange {
  id: string;
  topicIndex: number;
  questionIndex: number;
  startOffset: number;
  endOffset: number;
  color: string;
}
