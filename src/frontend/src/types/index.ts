export type QuestionType = "MCQ" | "ShortAnswer" | "LongAnswer";

export interface Question {
  id: string;
  chapter: string;
  questionType: QuestionType;
  text: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  marks: number;
}

export interface QuizResponse {
  questionId: string;
  userAnswer: string;
  isCorrect: boolean;
}

export interface QuizResult {
  id: string;
  chapter: string;
  score: number;
  total: number;
  responses: QuizResponse[];
  createdAt: number;
}

export interface ChapterInfo {
  id: string;
  name: string;
  questionCount: number;
}

export const CBSE_CHAPTERS: ChapterInfo[] = [
  {
    id: "ch1",
    name: "Basic Concepts of Economics and Allocation of Resources",
    questionCount: 0,
  },
  { id: "ch2", name: "Market and Revenue Curves", questionCount: 0 },
  { id: "ch3", name: "Cost Curves", questionCount: 0 },
  {
    id: "ch4",
    name: "Theory of Price and Output Determination",
    questionCount: 0,
  },
  {
    id: "ch5",
    name: "Price Determination of Factors of Production",
    questionCount: 0,
  },
  { id: "ch6", name: "Banking and Monetary Policy", questionCount: 0 },
  { id: "ch7", name: "Government Finance", questionCount: 0 },
  { id: "ch8", name: "International Trade", questionCount: 0 },
  {
    id: "ch9",
    name: "Poverty, Inequality, Unemployment and Human Resources",
    questionCount: 0,
  },
  {
    id: "ch10",
    name: "Foreign Trade and Foreign Employment of Nepal",
    questionCount: 0,
  },
  { id: "ch11", name: "Development Planning in Nepal", questionCount: 0 },
  { id: "ch12", name: "Sustainable Development", questionCount: 0 },
  {
    id: "ch13",
    name: "Review of Basic Subject Matter of Statistics",
    questionCount: 0,
  },
  { id: "ch14", name: "Data Collection", questionCount: 0 },
  { id: "ch15", name: "Measures of Dispersion", questionCount: 0 },
  { id: "ch16", name: "Index Number", questionCount: 0 },
];

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  MCQ: "Multiple Choice",
  ShortAnswer: "Short Answer",
  LongAnswer: "Long Answer",
};

export const QUESTION_TYPE_COLORS: Record<QuestionType, string> = {
  MCQ: "bg-primary/10 text-primary border-primary/20",
  ShortAnswer: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  LongAnswer: "bg-chart-1/10 text-chart-1 border-chart-1/20",
};
