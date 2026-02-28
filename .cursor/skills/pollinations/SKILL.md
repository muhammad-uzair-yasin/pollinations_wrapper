---
name: pollinations
description: Complete reference for the Pollinations AI platform — gen.pollinations.ai and media.pollinations.ai. Covers authentication, all API endpoints (image, text, audio, video, chat completions, account, media upload), model IDs, pricing, SDK, MCP, and BYOP. Use when integrating Pollinations, calling the Pollinations API, choosing models, or answering questions about pollinations.ai, enter.pollinations.ai, or the GitHub repo.
---

# Pollinations — Complete Reference

Use this skill when working with the Pollinations API, building integrations, or answering questions about pollinations.ai. For a quick endpoint list see [endpoints.md](endpoints.md). For full request/response details see [reference.md](reference.md).

## Base URLs

- **Generation API:** `https://gen.pollinations.ai`
- **Dashboard / keys:** `https://enter.pollinations.ai`
- **API docs:** `https://enter.pollinations.ai/api/docs`
- **Media uploads:** `https://media.pollinations.ai` (upload, then reference by hash)

## Authentication

- **Get keys:** [enter.pollinations.ai](https://enter.pollinations.ai)
- **Secret keys (`sk_`):** Server-side only, no rate limits. Use header `Authorization: Bearer YOUR_API_KEY` or query `?key=YOUR_API_KEY`.
- **Publishable keys (`pk_`):** Beta, client-side; IP rate-limited (1 pollen/IP/hour). Not for production.
- **Never expose `sk_`** in client code or public URLs.
- **Model restrictions:** Keys can be scoped to specific models at enter.pollinations.ai.

## Quick Examples

**Image (GET):**
```bash
curl 'https://gen.pollinations.ai/image/a%20cat?model=flux' -H 'Authorization: Bearer YOUR_API_KEY' -o image.jpg
```

**Text (simple GET):**
```bash
curl 'https://gen.pollinations.ai/text/Hello%20world?key=YOUR_API_KEY'
```

**Chat (OpenAI-compatible):**
```bash
curl 'https://gen.pollinations.ai/v1/chat/completions' \
  -H 'Authorization: Bearer YOUR_API_KEY' -H 'Content-Type: application/json' \
  -d '{"model": "openai", "messages": [{"role": "user", "content": "Hello"}]}'
```

**Audio TTS (GET):**
```bash
curl 'https://gen.pollinations.ai/audio/Hello%20world?voice=nova&key=YOUR_API_KEY' -o speech.mp3
```

**Audio TTS (OpenAI-style POST):**
```bash
curl 'https://gen.pollinations.ai/v1/audio/speech' \
  -H 'Content-Type: application/json' -H 'Authorization: Bearer YOUR_API_KEY' \
  -d '{"model": "tts-1", "input": "Hello!", "voice": "nova"}' -o speech.mp3
```

**Discover models:**
- Text: `GET https://gen.pollinations.ai/v1/models`
- Image: `GET https://gen.pollinations.ai/image/models`
- Audio: `GET https://gen.pollinations.ai/audio/models`

## Capabilities by Type

| Type   | Endpoints / Notes |
|--------|--------------------|
| Image  | `GET /image/{prompt}` — model param: flux, turbo, gptimage, kontext, seedream, nanobanana, etc. |
| Video  | Same `/image/{prompt}` with model `veo` or `seedance` (veo 4–8s, seedance 2–10s). |
| Text   | `GET /text/{prompt}` or `POST /v1/chat/completions` (OpenAI-compatible, streaming, vision, tools). |
| Audio  | `GET /audio/{text}` or `POST /v1/audio/speech` (TTS/music), `POST /v1/audio/transcriptions` (Whisper/Scribe). |
| Account| `GET /account/balance`, `/account/profile`, `/account/usage`, `/account/key`. |
| Media  | `POST https://media.pollinations.ai/upload` (max 10MB), then `GET https://media.pollinations.ai/{hash}`. |

## Model Selection (common IDs)

- **Image:** `flux` (default), `zimage`, `klein`, `gptimage`, `seedream`, `kontext`, `nanobanana`, `imagen-4`, `grok-imagine` (alpha).
- **Video:** `veo`, `seedance`, `seedance-pro`, `ltx-2`, `wan`, `grok-video` (alpha).
- **Text:** `openai` (default), `claude`, `claude-fast`, `deepseek`, `gemini`, `gemini-fast`, `perplexity-fast`, `nomnom`, `polly` (agents, alpha).
- **Audio TTS:** `elevenlabs`, `tts-1`; **Music:** `elevenmusic` or `music`. **STT:** `whisper-large-v3`, `scribe`.

Check `/v1/models`, `/image/models`, `/audio/models` for the current list and key restrictions.

## Pricing and Pollen

- **Pollen:** Pay-as-you-go; ~$1 ≈ 1 Pollen. Daily tier grants + purchased pollen; some models are paid-only (require purchased pollen).
- **Pricing:** Per model — e.g. per image, per million tokens, per second of audio/video. See [enter.pollinations.ai](https://enter.pollinations.ai) for live pricing and [reference.md](reference.md) for metrics.

## Chat Completions Extras

- **Vision:** Send `content` as array with `type: "text"` and `type: "image_url"` with `url`.
- **Streaming:** Set `"stream": true` and consume SSE.
- **Tools:** Gemini `code_execution`, `google_search`; other models support `tools` / `tool_choice` (OpenAI-style).
- **Caching:** `cache_control: { "type": "ephemeral" }` on messages for prompt caching where supported.

## Audio Details

- **TTS voices:** alloy, echo, fable, onyx, nova, shimmer, ash, ballad, coral, sage, verse, rachel, domi, bella, elli, and more; or custom ElevenLabs voice ID (UUID).
- **Formats:** mp3, opus, aac, flac, wav, pcm.
- **Music:** model `elevenmusic`; params `duration` (3–300s), `instrumental=true`.
- **Transcription:** multipart `file`; models `whisper-large-v3`, `whisper-1`, `scribe`; formats json, text, srt, verbose_json, vtt.

## Error Handling

- **401:** Missing or invalid API key.
- **402:** Insufficient pollen or key budget.
- **403:** No permission for resource or model.
- **400/500:** See response body `error.message` and `error.code` (e.g. BAD_REQUEST, INTERNAL_ERROR).

## SDK and MCP

- **SDK:** [packages/sdk](https://github.com/pollinations/pollinations/tree/main/packages/sdk) — Node, browser, React.
- **MCP:** `npx @pollinations_ai/mcp` — images and audio for AI assistants. Config: `"mcpServers": { "pollinations": { "command": "npx", "args": ["@pollinations_ai/mcp"] } }`.
- **BYOP:** Bring Your Own Pollen — users pay their usage; see repo BRING_YOUR_OWN_POLLEN.md.

## External Links

- [API docs](https://enter.pollinations.ai/api/docs)
- [Dashboard](https://enter.pollinations.ai)
- [GitHub pollinations/pollinations](https://github.com/pollinations/pollinations)
- [APIDOCS.md in repo](https://github.com/pollinations/pollinations/blob/main/APIDOCS.md)

## When to Use This Skill

- Implementing or debugging Pollinations API calls.
- Choosing models or endpoints for image, text, audio, or video.
- Explaining auth, keys, or Pollen/pricing.
- Referencing media upload, chat completions, or account endpoints.
