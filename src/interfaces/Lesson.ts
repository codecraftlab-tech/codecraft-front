export interface Lesson {
  id: string;
  title: string;
  content: string;
  urlVideo: string | null;
  materials: { name: string; url: string }[];
  questions: {
    id: string;
    statement: string;
    status: string;
    questionType: string;
    level: string;
    answers: {
      id: string;
      text: string;
      isCorrect: boolean;
    }[];
  }[];
}
