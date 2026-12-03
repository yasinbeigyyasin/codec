export type LessonSection = {
  title: string;
  body: string[];
  bullets?: string[];
};

export type LessonExample = {
  title: string;
  code: string;
  output: string;
  explanation: string;
  language?: "python" | "bash";
};

export type QuizQuestion = {
  question: string;
  code?: string;
  options: string[];
  answer: number;
  explanation: string;
};

export type Lesson = {
  id: string;
  group: string;
  title: string;
  duration: string;
  summary: string;
  points: string[];
  sections: LessonSection[];
  examples: LessonExample[];
  mistakes: string[];
  quiz: QuizQuestion[];
};