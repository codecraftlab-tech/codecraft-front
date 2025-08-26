import { Lesson } from "./Lesson";

export interface LessonPanelProps {
  lesson: Lesson | null;
  onPrevLesson: () => void;
  onNextLesson: () => void;
  disablePrev: boolean;
  disableNext: boolean;
}
