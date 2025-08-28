import { Trail } from "./Trail";

export interface TrailCardProps {
  trail: Trail;
  isSelected: boolean;
  onClick: () => void;
  onHover?: () => void;
  onLeave?: () => void;
}
