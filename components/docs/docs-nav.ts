export interface NavItem {
  label: string;
  href: string;
  icon: string;
  external?: boolean;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const docsNavSections: NavSection[] = [
  {
    title: "GETTING STARTED",
    items: [
      { label: "Introduction", href: "#introduction", icon: "book" },
      { label: "Authentication", href: "#authentication", icon: "key" },
    ],
  },
  {
    title: "API ENDPOINTS",
    items: [
      { label: "Chat Completions", href: "#chat-completions", icon: "chat" },
      { label: "Embeddings", href: "#embeddings", icon: "cube" },
      { label: "Image Generation", href: "#image-generation", icon: "image" },
      { label: "Text-to-Speech", href: "#text-to-speech", icon: "sound" },
      { label: "Speech-to-Text", href: "#speech-to-text", icon: "mic" },
      { label: "Responses", href: "#responses", icon: "return" },
      { label: "Models", href: "#models", icon: "models" },
      { label: "Usage Statistics", href: "#usage-statistics", icon: "chart" },
    ],
  },
  {
    title: "RESOURCES",
    items: [
      { label: "Discord Community", href: "#discord", icon: "discord", external: true },
      { label: "Available Models", href: "#available-models", icon: "models" },
      { label: "Pricing", href: "#pricing", icon: "chart" },
    ],
  },
];
