import { Course } from "./Course";

export interface CourseCardProps extends Course {
  img: string;
  status: "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED";
}
