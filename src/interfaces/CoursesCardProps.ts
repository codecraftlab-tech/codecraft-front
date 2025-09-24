export interface CoursesCardProps {
  id: string;
  title: string;
  hours: number;
  icon: string;
  isEnrolled: boolean;
  onEnroll: (courseId: string) => Promise<void>;
  isLoading: boolean;
}
