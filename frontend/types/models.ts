export type ModelCategory =
  | "all"
  | "chat"
  | "image"
  | "speech"
  | "audio"
  | "moderation"
  | "embedding";

export type ModelTier = "Free" | "Plus" | "Premium" | "Max";

export interface Model {
  id: string;
  name: string;
  provider: string;
  category: ModelCategory;
  capabilityTags: string[];
  tier: ModelTier;
  versionOrCount: number;
}

export interface CategoryCount {
  id: ModelCategory;
  label: string;
  count: number;
}
