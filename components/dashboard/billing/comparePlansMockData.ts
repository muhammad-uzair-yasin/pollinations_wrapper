export interface ComparePlanItem {
  id: string;
  name: string;
  priceMonthly: number;
  priceQuarterly: number;
  priceYearly: number;
  tokensPerDay: string;
  rpm: number;
  accessSummary: string;
  features: string[];
  chatModels: number;
  imageModels: number;
  otherModels: number;
  totalModels: number;
  inheritedFrom?: string;
  newAtTierModels: string[];
  newAtTierMoreCount?: number;
}

export const COMPARE_PLANS: ComparePlanItem[] = [
  {
    id: "small",
    name: "Small",
    priceMonthly: 10,
    priceQuarterly: 30,
    priceYearly: 120,
    tokensPerDay: "12M tokens per day",
    rpm: 30,
    accessSummary: "Access to premium models",
    features: ["12M tokens per day", "30 requests per minute", "Access to premium models"],
    chatModels: 133,
    imageModels: 21,
    otherModels: 20,
    totalModels: 174,
    newAtTierModels: ["claude-haiku-4.5", "flux.2-flex", "flux.2-pro", "gemini-3-pro-preview", "gemini-3.1-pro-preview", "gpl-image-15"],
    newAtTierMoreCount: 5,
  },
  {
    id: "basic",
    name: "Basic",
    priceMonthly: 20,
    priceQuarterly: 60,
    priceYearly: 240,
    tokensPerDay: "25M tokens per day",
    rpm: 65,
    accessSummary: "Access to premium models",
    features: ["25M tokens per day", "65 requests per minute", "Access to premium models"],
    chatModels: 133,
    imageModels: 21,
    otherModels: 20,
    totalModels: 174,
    inheritedFrom: "Small",
    newAtTierModels: [],
    newAtTierMoreCount: 0,
  },
  {
    id: "plus",
    name: "Plus",
    priceMonthly: 40,
    priceQuarterly: 120,
    priceYearly: 480,
    tokensPerDay: "50M tokens per day",
    rpm: 65,
    accessSummary: "Premium models + Claude Sonnet",
    features: ["50M tokens per day", "65 requests per minute", "Premium models", "Claude Sonnet access"],
    chatModels: 136,
    imageModels: 21,
    otherModels: 20,
    totalModels: 177,
    inheritedFrom: "Basic",
    newAtTierModels: ["claude-sonnet-4", "claude-sonnet-4.5", "claude-sonnet-4.6"],
    newAtTierMoreCount: 0,
  },
  {
    id: "max",
    name: "Max",
    priceMonthly: 80,
    priceQuarterly: 240,
    priceYearly: 960,
    tokensPerDay: "100M tokens per day",
    rpm: 80,
    accessSummary: "Premium models + Claude Opus",
    features: ["100M tokens per day", "80 requests per minute", "Premium models", "Claude Opus access"],
    chatModels: 138,
    imageModels: 21,
    otherModels: 20,
    totalModels: 179,
    inheritedFrom: "Plus",
    newAtTierModels: ["claude-opus-4.5", "claude-opus-4.6"],
    newAtTierMoreCount: 0,
  },
  {
    id: "ultra",
    name: "Ultra",
    priceMonthly: 140,
    priceQuarterly: 420,
    priceYearly: 1680,
    tokensPerDay: "200M tokens per day",
    rpm: 100,
    accessSummary: "Full access to all models",
    features: ["200M tokens per day", "100 requests per minute", "Full access to all models"],
    chatModels: 138,
    imageModels: 23,
    otherModels: 20,
    totalModels: 181,
    inheritedFrom: "Max",
    newAtTierModels: ["sora-2", "veo-3.1"],
    newAtTierMoreCount: 0,
  },
];
