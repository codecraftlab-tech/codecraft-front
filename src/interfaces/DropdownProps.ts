import { LucideIcon } from "lucide-react";

export interface DropdownProps<T> {
  label: string;
  items: T[];
  currentIndex: number;
  isOpen: boolean;
  onToggle: () => void;
  onSelect: (index: number) => void;
  getItemLabel: (item: T) => string;
  icon: LucideIcon;
  bgColor: string;
  dropdownColor: string;
  textColor: string;
  hoverColor: string;
  titleColor: string;
  onClose: () => void;
  withDividers?: boolean;
  maxHeight?: string;
}
