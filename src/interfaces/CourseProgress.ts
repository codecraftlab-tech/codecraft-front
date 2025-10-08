import { CourseInfo } from "./CourseInfo";

export interface CourseProgress {
  course: CourseInfo;
  status: "COMPLETED" | "IN_PROGRESS" | "NOT_STARTED";
  progress: number;
  lessonsLeft: number;
  lessonsQuantity: number;
  completedLessonsQuantity: number;
}
