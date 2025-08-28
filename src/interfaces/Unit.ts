import { Lesson } from "./Lesson";

export interface Unit {
  id: string;
  title: string;
  description: string;
  minimumDuration: string;
  questionsQuantity: number;
  moduleOrder: number;
  level: number;
  courseId: string;
  isActive: boolean;
  lessonsPage: {
    content: Lesson[];
  };
}
