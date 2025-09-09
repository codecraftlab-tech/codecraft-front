import { LevelingQuestion } from "./LevelingQuestion";

export interface QuestionSectionProps {
  question: LevelingQuestion;
  selectedAnswerId: string | null;
  onAnswer: (altId: string, isCorrect: boolean) => void;
}
