export interface Lesson {
  id: string;
  title: string;
  content: string;
  urlVideo: string | null;
  questionsPage: {
    content: {
      id: string;
      statement: string;
      status: boolean;
      questionType: string;
      level: string;
    }[];
  };
}
