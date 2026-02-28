import type { Model, CategoryCount } from "@/types/models";

export const CATEGORY_COUNTS: CategoryCount[] = [
  { id: "all", label: "ALL", count: 182 },
  { id: "chat", label: "CHAT", count: 139 },
  { id: "image", label: "IMAGE", count: 23 },
  { id: "speech", label: "SPEECH", count: 10 },
  { id: "audio", label: "AUDIO", count: 4 },
  { id: "moderation", label: "MODERATION", count: 3 },
  { id: "embedding", label: "EMBEDDING", count: 3 },
];

export const MOCK_MODELS: Model[] = [
  { id: "1", name: "claude-haiku-4.5", provider: "anthropic", category: "chat", capabilityTags: ["chat"], tier: "Premium", versionOrCount: 5 },
  { id: "2", name: "claude-opus-4.5", provider: "anthropic", category: "chat", capabilityTags: ["chat"], tier: "Max", versionOrCount: 30 },
  { id: "3", name: "claude-opus-4.6", provider: "anthropic", category: "chat", capabilityTags: ["chat"], tier: "Max", versionOrCount: 30 },
  { id: "4", name: "claude-sonnet-4", provider: "anthropic", category: "chat", capabilityTags: ["chat"], tier: "Plus", versionOrCount: 12 },
  { id: "5", name: "claude-sonnet-4.5", provider: "anthropic", category: "chat", capabilityTags: ["chat"], tier: "Plus", versionOrCount: 12 },
  { id: "6", name: "claude-sonnet-4.6", provider: "anthropic", category: "chat", capabilityTags: ["chat"], tier: "Plus", versionOrCount: 12 },
  { id: "7", name: "codestral-2508", provider: "mistral", category: "chat", capabilityTags: ["chat"], tier: "Free", versionOrCount: 1.2 },
  { id: "8", name: "codestral-latest", provider: "mistral", category: "chat", capabilityTags: ["chat"], tier: "Free", versionOrCount: 1.2 },
  { id: "9", name: "cogvideox-flash", provider: "zal", category: "image", capabilityTags: ["image"], tier: "Free", versionOrCount: 5 },
  { id: "10", name: "command-a-03-2025", provider: "cohere", category: "chat", capabilityTags: ["chat"], tier: "Free", versionOrCount: 1 },
  { id: "11", name: "command-a-reasoning-08-2025", provider: "cohere", category: "chat", capabilityTags: ["chat"], tier: "Free", versionOrCount: 1 },
  { id: "12", name: "command-a-vision-07-2025", provider: "cohere", category: "chat", capabilityTags: ["chat"], tier: "Free", versionOrCount: 1 },
  { id: "13", name: "command-r-08-2024", provider: "cohere", category: "chat", capabilityTags: ["chat"], tier: "Free", versionOrCount: 1 },
  { id: "14", name: "command-r-plus-08-2024", provider: "cohere", category: "chat", capabilityTags: ["chat"], tier: "Free", versionOrCount: 1 },
  { id: "15", name: "command-r7b-12-2024", provider: "cohere", category: "chat", capabilityTags: ["chat"], tier: "Free", versionOrCount: 1 },
];
