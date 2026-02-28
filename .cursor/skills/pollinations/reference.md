# Pollinations API — Detailed Reference

Source: [APIDOCS.md](https://github.com/pollinations/pollinations/blob/main/APIDOCS.md), [enter.pollinations.ai/api/docs](https://enter.pollinations.ai/api/docs).

## Account

**GET /account/profile** — Profile: name, email, githubUsername, image, tier, createdAt, nextResetAt. Tiers: anonymous, microbe, spore, seed, flower, nectar, router. Needs `account:profile`.

**GET /account/balance** — `{ "balance": number }`. Needs `account:balance`.

**GET /account/usage** — `{ "usage": [...], "count": number }`. Each record: timestamp, type, model, api_key, meter_source, input_*_tokens, output_*_tokens, cost_usd, response_time_ms. Needs `account:usage`. Optional format (json/csv).

**GET /account/usage/daily** — Aggregated by date/model; last 90 days; cached 1h. Same permission.

**GET /account/key** — Key status: valid, type (publishable|secret), name, expiresAt, expiresIn, permissions (account[], models[]), pollenBudget, rateLimitEnabled.

---

## Model discovery

**GET /v1/models** — `{ "object": "list", "data": [ { "id", "object": "model", "created" } ] }`. Filtered by key model restrictions.

**GET /image/models**, **GET /text/models**, **GET /audio/models** — Arrays of model objects with pricing and capabilities. Same filtering.

---

## GET /text/{prompt}

Query params: `key` or use Bearer. Response: **text/plain** generated text. Errors: 400, 401, 402, 403, 500 with JSON `{ status, success, error: { code, message, timestamp, requestId } }`.

---

## POST /v1/chat/completions

OpenAI-compatible. **Body:** `messages` (required), `model` (default openai), `stream`, `max_tokens`, `temperature`, `top_p`, `frequency_penalty`, `presence_penalty`, `repetition_penalty`, `stop`, `seed`, `user`, `response_format`, `tools`, `tool_choice`, `functions`, `function_call`, `logit_bias`, `logprobs`, `top_logprobs`, `thinking`, `thinking_budget`, `reasoning_effort`, `modalities` (e.g. text, audio), `audio` (voice, format for audio out), `cache_control` on messages (ephemeral for caching), `parallel_tool_calls`. **Message content:** string or array of parts (type text | image_url with url). **Response:** id, choices[{ message: { role, content, tool_calls, content_blocks, audio, reasoning_content }, finish_reason }], created, model, usage, optional citations, user_tier.

---

## GET /image/{prompt}

Query: `model` (flux default; image: flux, turbo, gptimage, kontext, seedream, nanobanana, etc.; video: veo, seedance), `key` or Bearer. Returns **image/jpeg**, **image/png**, or **video/mp4** binary. Same error schema as above.

---

## GET /audio/{text}

Query: `voice`, `model` (elevenlabs, tts-1, elevenmusic/music), `key` or Bearer. TTS voices: alloy, echo, fable, onyx, nova, shimmer, ash, ballad, coral, sage, verse, rachel, domi, bella, elli, charlotte, dorothy, sarah, emily, lily, matilda, adam, antoni, arnold, josh, sam, daniel, charlie, james, fin, callum, liam, george, brian, bill. Output formats: mp3, opus, aac, flac, wav, pcm. Music: duration (3–300), instrumental. Returns **audio/*** binary.

---

## POST /v1/audio/speech

OpenAI TTS compatible. **Body:** `input` (required, max 4096 chars), `model`, `voice` (default alloy), `response_format` (mp3|opus|aac|flac|wav|pcm), `speed` (0.25–4), `duration` (music), `instrumental` (music). Returns audio binary. Same voices as GET /audio.

---

## POST /v1/audio/transcriptions

OpenAI Whisper compatible. **Multipart:** `file` (required). **Params:** model (whisper-large-v3, whisper-1, scribe), language (ISO-639-1), prompt, response_format (json|text|srt|verbose_json|vtt), temperature. Formats: mp3, mp4, mpeg, mpga, m4a, wav, webm. **Response:** `{ "text": "..." }` or format-specific.

---

## Media (media.pollinations.ai)

**POST /upload** — Body: multipart/form-data, raw binary, or base64 JSON. Max 10MB. **Response:** `{ id, url, contentType, size, duplicate }`. 401 missing/invalid key; 413 too large; 415 unsupported type.

**GET /{hash}** — Get file by content hash. No auth. Cached. 400 invalid hash; 404 not found.

**HEAD /{hash}** — Existence + metadata (Content-Type, Content-Length, X-Content-Hash).

---

## Error codes

- **UNAUTHORIZED** (401) — API key missing/invalid.
- **PAYMENT_REQUIRED** (402) — Insufficient pollen or key budget.
- **FORBIDDEN** (403) — No permission for resource/model.
- **BAD_REQUEST** (400) — Invalid input; check error.details.
- **INTERNAL_ERROR** (500) — Server error; requestId for support.

---

## Pricing metrics (from enter.pollinations.ai)

- /img — per image
- /M — per million tokens (input/output/cached)
- /sec — per second (video/audio)
- /1K chars — per 1000 characters (e.g. TTS)

Model capabilities: vision, reasoning, audio in/out, search, code exec. Token types: text, image, cached, video, audio. Tier grants used first; paid-only models require purchased pollen.
