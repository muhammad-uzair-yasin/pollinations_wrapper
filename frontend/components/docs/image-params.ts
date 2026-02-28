import type { ParamRow } from "./chat-completions-params";

export const imageParams: ParamRow[] = [
  {
    name: "prompt",
    required: true,
    type: "string",
    description: "Text description of the image to generate.",
  },
  {
    name: "model",
    required: false,
    type: "string",
    description:
      "Model ID for image generation (e.g., flux, turbo, gptimage, seedream).",
  },
  {
    name: "n",
    required: false,
    type: "integer",
    description: "Number of images to generate (default 1).",
  },
  {
    name: "size",
    required: false,
    type: "string",
    description:
      "Image dimensions (e.g., 1024x1024, 1792x1024). Supported values depend on the model.",
  },
];
