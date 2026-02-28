# Quick Task 2: Playground Settings modal + Images view

---
tasks: 2
---

## Objective

Add (1) a Playground Settings modal matching plaground_stting_page.png (API Key, Endpoint URL, Model filter, System Prompt, Max Tokens, Temperature, Top P, Reasoning Effort, Code syntax highlighting, Use /v1/responses API, Custom Parameters JSON, Cancel/Save), opened from the sidebar Settings button; and (2) Playground Images view matching play_ground_image_version.png: when Images mode is active, show sidebar with New Collection, collection list (e.g. Collection 1, 0 images), Settings; main area with collection header, empty state "No images yet", and bottom bar with model/size/style dropdowns, prompt input, Generate button. OmniGenAI branding, dark theme, UI only; no file over 500 lines.

## Task 1: Settings modal

- **Files:** `store/use-playground-store.ts` (add `settingsOpen`, `setSettingsOpen`; optional: settings fields if persisting), `components/playground/PlaygroundSettingsModal.tsx` (new), `components/playground/PlaygroundSidebar.tsx` (wire Settings button to open modal).
- **Actions:** Create a modal component with title "Settings", close X; sections: API Key (input + eye + import icons), Endpoint URL (default "https://api.navy" or OmniGenAI endpoint), Model filter (toggle + description), System Prompt (textarea "You are a helpful assistant..."), Max Tokens (input 4096), Temperature (slider 0–2, label "Temperature: 1"), Top P (slider, label "Top P: 1"), Reasoning Effort (dropdown "Default"), Code syntax highlighting (toggle on), Use /v1/responses API (toggle + description), Custom Parameters (JSON textarea with frequency_penalty, presence_penalty); footer Cancel and Save. Use existing dark theme tokens; modal overlay and rounded panel. In sidebar, Settings button calls `setSettingsOpen(true)`; modal receives `open` and `onClose` (setSettingsOpen(false)).
- **Verify:** Clicking Settings in playground sidebar opens the modal; Cancel/close X dismisses it; layout matches screenshot.

## Task 2: Images view

- **Files:** `store/use-playground-store.ts` (add `mode: "chat" | "images"`, `setMode`, `collections`, `currentCollectionId`, `addCollection`, `setCurrentCollectionId`), `components/playground/PlaygroundSidebar.tsx` (when mode is images: show Images active, Chat greyed; "+ New Collection", collection list; Settings), `components/playground/ImagesView.tsx` (new: collection header, empty state "No images yet" + subtitle, bottom bar: model dropdown gpt-image-1.5, size 1024x1024, style Medium, Opaque, paperclip, prompt "Describe the image you want to create...", Generate button), `app/playground/page.tsx` (if mode === "images" render ImagesView else current Chat UI).
- **Actions:** Extend store with mode and collections (id, title, imageCount). Sidebar: make Chat and Images both clickable; Images active highlights Images tab and shows New Collection + list. Create ImagesView with header "Collection 1", empty state icon + text, and input bar with dropdowns and Generate button. Page switches content by mode.
- **Verify:** Clicking Images in sidebar switches to Images view; New Collection adds a collection; main shows empty state and image prompt bar; clicking Chat switches back.

## Must-haves

- Settings modal opens from sidebar Settings; contains all controls from screenshot; Cancel/Save/close dismiss.
- Images mode: sidebar shows Images active, New Collection, collection list; main shows collection header, "No images yet", prompt bar with model/size/style, prompt input, Generate button.
- OmniGenAI branding; dark theme; no file over 500 lines.
