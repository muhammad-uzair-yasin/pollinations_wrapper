import type { ParamRow } from "./chat-completions-params";

export const sttParams: ParamRow[] = [
  {
    name: "file",
    required: true,
    type: "file",
    description: "Audio file to transcribe (multipart upload).",
  },
  {
    name: "model",
    required: false,
    type: "string",
    description:
      "Transcription model (e.g., whisper-large-v3, whisper-1, scribe).",
  },
  {
    name: "language",
    required: false,
    type: "string",
    description: "ISO language code for the audio (optional; auto-detected if omitted).",
  },
  {
    name: "response_format",
    required: false,
    type: "string",
    description: "Output format: json, text, srt, verbose_json, vtt.",
  },
];
