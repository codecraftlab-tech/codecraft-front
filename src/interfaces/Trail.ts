import { Course } from "./Course";

export interface Trail {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
  img?: string;
  courses: {
    content: Course[];
  };
}
