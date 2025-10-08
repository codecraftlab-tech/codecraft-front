export interface CourseCompletedModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseId: string;
  courseName: string;
}
