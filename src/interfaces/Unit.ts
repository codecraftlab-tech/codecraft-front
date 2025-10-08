import { Lesson } from "./Lesson";
import { Page } from "./Page";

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
  lessonsPage: Page<Lesson>;
}
