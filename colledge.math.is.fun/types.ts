
export type GameCategory = "arcade" | "strategy" | "sports" | "puzzle" | "other" | "all";

export interface Game {
  id: string;
  title: string;
  description: string;
  category: Exclude<GameCategory, "all">;
  url: string;
  icon: string;
  color: string;
  tags?: string[];
}
