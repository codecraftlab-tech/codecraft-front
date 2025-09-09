export interface QuestionPanelProps {
  questionIds: string[];
  onQuestionSelect?: (questionId: string) => void;
}
