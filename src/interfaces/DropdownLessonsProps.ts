import { Lesson } from "./Lesson";

export interface DropdownLessonsProps {
  lessons: Lesson[];
  currentIndex: number;
  isOpen: boolean;
  onToggle: () => void;
  onSelect: (index: number) => void;
}
