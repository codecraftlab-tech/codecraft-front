export interface LessonPanelProps {
  lessonId: string;
  onPrevLesson: () => void;
  onNextLesson: () => void;
  onSlideChange?: (isQuestion: boolean) => void;
  onQuestionSelect?: (id: string) => void;
  disablePrev: boolean;
  disableNext: boolean;
  onCompleteLesson?: () => Promise<void>; 
}
