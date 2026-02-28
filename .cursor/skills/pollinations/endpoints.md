# Pollinations API — All Endpoints

Base: **https://gen.pollinations.ai** unless noted. Auth: `Authorization: Bearer KEY` or `?key=KEY`.

## Account (require account:* permissions)

| Method | Path | Description |
|--------|------|--------------|
| GET | /account/profile | User profile (name, email, tier, nextResetAt) |
| GET | /account/balance | Pollen balance |
| GET | /account/usage | Usage history (JSON/CSV) |
| GET | /account/usage/daily | Daily aggregated usage (last 90 days) |
| GET | /account/key | API key status, permissions, budget |

## Model discovery

| Method | Path | Description |
|--------|------|--------------|
| GET | /v1/models | Text models (OpenAI-compatible list) |
| GET | /image/models | Image (and video) models with pricing |
| GET | /text/models | Text models with pricing/capabilities |
| GET | /audio/models | Audio models with pricing/capabilities |

## Generation

| Method | Path | Description |
|--------|------|--------------|
| GET | /text/{prompt} | Simple text generation (plain text response) |
| POST | /v1/chat/completions | Chat completions (OpenAI-compatible), vision, tools, streaming |
| GET | /image/{prompt} | Image or video from prompt (model= flux, veo, seedance, etc.) |
| GET | /audio/{text} | TTS or music from text (voice, model, format query params) |
| POST | /v1/audio/speech | TTS/music (OpenAI TTS compatible), JSON body |
| POST | /v1/audio/transcriptions | Speech-to-text (Whisper/Scribe), multipart file |

## Media (media.pollinations.ai)

| Method | Path | Description |
|--------|------|--------------|
| POST | https://media.pollinations.ai/upload | Upload file (max 10MB), returns hash URL |
| GET | https://media.pollinations.ai/{hash} | Retrieve file by hash (no auth) |
| HEAD | https://media.pollinations.ai/{hash} | Check existence and metadata |

## Legacy

- **Deprecated:** `/openai` — use `POST /v1/chat/completions` instead.
