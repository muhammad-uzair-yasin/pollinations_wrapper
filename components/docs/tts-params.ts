import type { ParamRow } from "./chat-completions-params";

export const ttsParams: ParamRow[] = [
  {
    name: "model",
    required: false,
    type: "string",
    description: "TTS model ID (e.g., tts-1, elevenlabs).",
  },
  {
    name: "input",
    required: true,
    type: "string",
    description: "Text to convert to speech.",
  },
  {
    name: "voice",
    required: false,
    type: "string",
    description:
      "Voice ID (e.g., alloy, echo, nova, shimmer). Depends on the model.",
  },
  {
    name: "response_format",
    required: false,
    type: "string",
    description: "Output format: mp3, opus, aac, flac, wav, pcm.",
  },
];
