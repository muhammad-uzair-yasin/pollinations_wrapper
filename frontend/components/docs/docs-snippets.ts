const BASE = "https://api.omnigenai.com/v1";

// --- Image Generation (POST /v1/images/generations) ---
export const imageCurl = `curl -X POST ${BASE}/images/generations \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "prompt": "a cat on a windowsill",
    "model": "flux",
    "n": 1,
    "size": "1024x1024"
  }'`;

export const imagePython = `import requests

response = requests.post(
    "${BASE}/images/generations",
    headers={
        "Content-Type": "application/json",
        "Authorization": "Bearer YOUR_API_KEY"
    },
    json={
        "prompt": "a cat on a windowsill",
        "model": "flux",
        "n": 1,
        "size": "1024x1024"
    }
)
print(response.json())`;

export const imageNode = `const response = await fetch("${BASE}/images/generations", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_API_KEY"
  },
  body: JSON.stringify({
    prompt: "a cat on a windowsill",
    model: "flux",
    n: 1,
    size: "1024x1024"
  })
});
const data = await response.json();`;

export const imageFetch = `fetch("${BASE}/images/generations", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_API_KEY"
  },
  body: JSON.stringify({
    prompt: "a cat on a windowsill",
    model: "flux",
    n: 1,
    size: "1024x1024"
  })
})
  .then(res => res.json())
  .then(data => console.log(data));`;

// --- Text-to-Speech (POST /v1/audio/speech) ---
export const ttsCurl = `curl -X POST ${BASE}/audio/speech \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{"model": "tts-1", "input": "Hello, world!", "voice": "nova"}' \\
  -o speech.mp3`;

export const ttsPython = `import requests

response = requests.post(
    "${BASE}/audio/speech",
    headers={
        "Content-Type": "application/json",
        "Authorization": "Bearer YOUR_API_KEY"
    },
    json={"model": "tts-1", "input": "Hello, world!", "voice": "nova"}
)
with open("speech.mp3", "wb") as f:
    f.write(response.content)`;

export const ttsNode = `const response = await fetch("${BASE}/audio/speech", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_API_KEY"
  },
  body: JSON.stringify({
    model: "tts-1",
    input: "Hello, world!",
    voice: "nova"
  })
});
const buffer = await response.arrayBuffer();`;

export const ttsFetch = `fetch("${BASE}/audio/speech", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_API_KEY"
  },
  body: JSON.stringify({
    model: "tts-1",
    input: "Hello, world!",
    voice: "nova"
  })
})
  .then(res => res.arrayBuffer())
  .then(buffer => { /* use buffer */ });`;

// --- Speech-to-Text (POST /v1/audio/transcriptions) ---
export const sttCurl = `curl -X POST ${BASE}/audio/transcriptions \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -F "file=@audio.mp3" \\
  -F "model=whisper-large-v3"`;

export const sttPython = `import requests

with open("audio.mp3", "rb") as f:
    response = requests.post(
        "${BASE}/audio/transcriptions",
        headers={"Authorization": "Bearer YOUR_API_KEY"},
        files={"file": f},
        data={"model": "whisper-large-v3"}
    )
print(response.json())`;

export const sttNode = `const formData = new FormData();
formData.append("file", fileBlob);
formData.append("model", "whisper-large-v3");

const response = await fetch("${BASE}/audio/transcriptions", {
  method: "POST",
  headers: { "Authorization": "Bearer YOUR_API_KEY" },
  body: formData
});
const data = await response.json();`;

export const sttFetch = `const formData = new FormData();
formData.append("file", fileBlob);
formData.append("model", "whisper-large-v3");

fetch("${BASE}/audio/transcriptions", {
  method: "POST",
  headers: { "Authorization": "Bearer YOUR_API_KEY" },
  body: formData
})
  .then(res => res.json())
  .then(data => console.log(data));`;

// --- Chat Completions ---
export const chatCompletionsCurl = `curl -X POST ${BASE}/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "model": "gpt-4o",
    "messages": [
      { "role": "user", "content": "Tell me a fun fact." }
    ]
  }'`;

export const chatCompletionsPython = `import requests

response = requests.post(
    "${BASE}/chat/completions",
    headers={
        "Content-Type": "application/json",
        "Authorization": "Bearer YOUR_API_KEY"
    },
    json={
        "model": "gpt-4o",
        "messages": [{"role": "user", "content": "Tell me a fun fact."}]
    }
)
print(response.json())`;

export const chatCompletionsNode = `const response = await fetch("${BASE}/chat/completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_API_KEY"
  },
  body: JSON.stringify({
    model: "gpt-4o",
    messages: [{ role: "user", content: "Tell me a fun fact." }]
  })
});
const data = await response.json();`;

export const chatCompletionsFetch = `fetch("${BASE}/chat/completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_API_KEY"
  },
  body: JSON.stringify({
    model: "gpt-4o",
    messages: [{ role: "user", content: "Tell me a fun fact." }]
  })
})
  .then(res => res.json())
  .then(data => console.log(data));`;

// --- Responses: streaming / SSE (conceptual; no single endpoint) ---
export const responsesStreamingFetch = `const res = await fetch("${BASE}/chat/completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_API_KEY"
  },
  body: JSON.stringify({
    model: "gpt-4o",
    messages: [{ role: "user", content: "Hello" }],
    stream: true
  })
});

const reader = res.body?.getReader();
const decoder = new TextDecoder();
if (reader) {
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    const chunk = decoder.decode(value, { stream: true });
    // Parse SSE lines; each event may contain "data: {json}"
    console.log(chunk);
  }
}`;

export const responsesStreamingCurl = `curl -X POST ${BASE}/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{"model": "gpt-4o", "messages": [{"role": "user", "content": "Hello"}], "stream": true}' \\
  -N`;

// --- Models (GET /v1/models) ---
export const modelsCurl = `curl -X GET ${BASE}/models \\
  -H "Authorization: Bearer YOUR_API_KEY"`;

export const modelsFetch = `const response = await fetch("${BASE}/models", {
  method: "GET",
  headers: { "Authorization": "Bearer YOUR_API_KEY" }
});
const data = await response.json();`;

export const modelsNode = `const response = await fetch("${BASE}/models", {
  method: "GET",
  headers: { "Authorization": "Bearer YOUR_API_KEY" }
});
const data = await response.json();`;

// --- Usage Statistics (GET /account/usage) ---
const ACCOUNT_BASE = "https://api.omnigenai.com";
export const usageCurl = `curl -X GET ${ACCOUNT_BASE}/account/usage \\
  -H "Authorization: Bearer YOUR_API_KEY"`;

export const usageFetch = `const response = await fetch("${ACCOUNT_BASE}/account/usage", {
  method: "GET",
  headers: { "Authorization": "Bearer YOUR_API_KEY" }
});
const data = await response.json();`;
