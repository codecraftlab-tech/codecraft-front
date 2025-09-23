export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  currentLessonId: string;
  currentUnitId: string;
  enrolledAt: string;
  active: boolean;
}
