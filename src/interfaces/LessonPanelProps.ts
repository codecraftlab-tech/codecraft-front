export interface LessonPanelProps {
  lessonId: string;
  onPrevLesson: () => void;
  onNextLesson: () => void;
  onQuestionSelect?: (id: string) => void;
  disablePrev: boolean;
  disableNext: boolean;
  onCompleteLesson?: () => Promise<void>; 
}
