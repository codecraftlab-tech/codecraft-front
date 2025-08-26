export interface Question {
  id: string;
  statement: string;
  status: boolean;
  questionType: string;
  level: string;
  answersPage: {
    content: {
      id: string;
      content: string;
      isCorrect: boolean;
    }[];
  };
}
