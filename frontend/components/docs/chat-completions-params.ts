export interface ParamRow {
  name: string;
  required: boolean;
  type: string;
  description: string;
}

export const chatCompletionsParams: ParamRow[] = [
  {
    name: "model",
    required: true,
    type: "string",
    description:
      'Model ID to use (e.g., gpt-5.2, claude-sonnet-4.5). Append ":search" for web search (e.g., "gpt-4o:search")',
  },
  {
    name: "messages",
    required: true,
    type: "array",
    description:
      "List of message objects with role and content. Content can be a string or an array of parts.",
  },
  {
    name: "max_tokens",
    required: false,
    type: "integer",
    description: "Maximum tokens to generate",
  },
  {
    name: "temperature",
    required: false,
    type: "number",
    description: "Sampling temperature (0.0-2.0)",
  },
  {
    name: "top_p",
    required: false,
    type: "number",
    description: "Nucleus sampling threshold (0.0-1.0)",
  },
  {
    name: "top_k",
    required: false,
    type: "integer",
    description: "Top-K sampling parameter (supported by some providers)",
  },
  {
    name: "stream",
    required: false,
    type: "boolean",
    description: "Enable streaming responses",
  },
  {
    name: "stop",
    required: false,
    type: "string | array",
    description: "Stop sequence(s) to end generation",
  },
  {
    name: "seed",
    required: false,
    type: "integer",
    description: "Random seed for reproducible outputs (supported by some providers)",
  },
  {
    name: "frequency_penalty",
    required: false,
    type: "number",
    description: "Penalize repeated tokens based on frequency (-2.0 to 2.0)",
  },
  {
    name: "presence_penalty",
    required: false,
    type: "number",
    description: "Penalize tokens based on presence (-2.0 to 2.0)",
  },
  {
    name: "reasoning_effort",
    required: false,
    type: "string",
    description:
      'Control thinking depth: "none", "minimal", "low", "medium", "high", "xhigh" (for thinking-capable models)',
  },
  {
    name: "response_format",
    required: false,
    type: "object",
    description:
      'Force output format: { type: "json_object" }, { type: "json_schema", json_schema: (...) }, or { type: "text" }',
  },
  {
    name: "tools",
    required: false,
    type: "array",
    description: "List of tool/function definitions for function calling",
  },
  {
    name: "tool_choice",
    required: false,
    type: "string | object",
    description:
      'Control tool usage: "auto", "none", "required", or { type: "function", function: { name: "..." } }',
  },
];
