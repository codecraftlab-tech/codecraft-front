import { Lesson } from "./Lesson";

export interface Unit {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}
