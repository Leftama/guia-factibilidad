export interface FeasibilityMetric {
  id: string;
  name: string;
  score: 1 | 2 | 3;
  category: 'técnica' | 'organizacional' | 'legal' | 'económica';
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: { text: string; value: number }[];
  category: string;
}

export interface AssessmentResult {
  score: number;
  maxScore: number;
  answers: Record<number, number>;
}
