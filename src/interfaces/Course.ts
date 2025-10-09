import { Unit } from "./Unit";

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  workload: number;
  img?: string;
  logoUrl?: string;
  isActive: boolean;
  unitsPage: {
    content: Unit[];
  };
}
