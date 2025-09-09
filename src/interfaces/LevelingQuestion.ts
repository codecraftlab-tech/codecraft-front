import { Alternative } from "./Alternative";

export interface LevelingQuestion {
  statament: string;
  isActive: boolean;
  level: number;
  alternatives: Alternative[];
}
