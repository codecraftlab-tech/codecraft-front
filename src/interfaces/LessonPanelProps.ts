export interface LessonPanelProps {
  lessonId: string;
  onPrevLesson: () => void;
  onNextLesson: () => void;
  disablePrev: boolean;
  disableNext: boolean;
}
