import { create } from "zustand";

export interface ChatItem {
  id: string;
  title: string;
  messageCount: number;
}

export interface CollectionItem {
  id: string;
  title: string;
  imageCount: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

type PlaygroundMode = "chat" | "images";

interface PlaygroundState {
  currentChatId: string | null;
  chats: ChatItem[];
  inputText: string;
  selectedModel: string;
  autoScroll: boolean;
  setCurrentChatId: (id: string | null) => void;
  setInputText: (text: string) => void;
  setSelectedModel: (model: string) => void;
  setAutoScroll: (value: boolean) => void;
  addChat: () => void;
  messagesByChatId: Record<string, ChatMessage[]>;
  addMessage: (chatId: string, role: "user" | "assistant", content: string) => void;
  clearMessages: (chatId: string) => void;
  settingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;
  mode: PlaygroundMode;
  setMode: (mode: PlaygroundMode) => void;
  collections: CollectionItem[];
  currentCollectionId: string | null;
  addCollection: () => void;
  setCurrentCollectionId: (id: string | null) => void;
  hasAttemptedFirstSend: boolean;
  setHasAttemptedFirstSend: (value: boolean) => void;
  showImportApiKeyModal: boolean;
  setShowImportApiKeyModal: (open: boolean) => void;
}

function nextChatTitle(chats: ChatItem[]): string {
  const max = chats.reduce(
    (acc, c) => {
      const n = parseInt(c.title.replace(/\D/g, ""), 10);
      return Number.isNaN(n) ? acc : Math.max(acc, n);
    },
    0
  );
  return `Chat ${max + 1}`;
}

export const usePlaygroundStore = create<PlaygroundState>((set) => ({
  currentChatId: "1",
  chats: [{ id: "1", title: "Chat 1", messageCount: 0 }],
  inputText: "",
  selectedModel: "gpt-5.3-codex",
  autoScroll: true,
  setCurrentChatId: (id) => set({ currentChatId: id }),
  setInputText: (text) => set({ inputText: text }),
  setSelectedModel: (model) => set({ selectedModel: model }),
  setAutoScroll: (value) => set({ autoScroll: value }),
  addChat: () =>
    set((state) => {
      const id = String(Date.now());
      const title = nextChatTitle(state.chats);
      const newChat: ChatItem = { id, title, messageCount: 0 };
      return {
        chats: [...state.chats, newChat],
        currentChatId: id,
        messagesByChatId: { ...state.messagesByChatId, [id]: [] },
      };
    }),
  messagesByChatId: { "1": [] },
  addMessage: (chatId, role, content) =>
    set((state) => {
      const list = state.messagesByChatId[chatId] ?? [];
      const msg: ChatMessage = {
        id: String(Date.now()),
        role,
        content,
        createdAt: new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      const nextList = [...list, msg];
      const chats = state.chats.map((c) =>
        c.id === chatId
          ? { ...c, messageCount: nextList.length }
          : c
      );
      return {
        messagesByChatId: { ...state.messagesByChatId, [chatId]: nextList },
        chats,
      };
    }),
  clearMessages: (chatId) =>
    set((state) => ({
      messagesByChatId: {
        ...state.messagesByChatId,
        [chatId]: [],
      },
      chats: state.chats.map((c) =>
        c.id === chatId ? { ...c, messageCount: 0 } : c
      ),
    })),
  settingsOpen: false,
  setSettingsOpen: (open) => set({ settingsOpen: open }),
  mode: "chat",
  setMode: (mode) => set({ mode }),
  collections: [{ id: "1", title: "Collection 1", imageCount: 0 }],
  currentCollectionId: "1",
  addCollection: () =>
    set((state) => {
      const id = String(Date.now());
      const n = state.collections.length + 1;
      const newCol: CollectionItem = {
        id,
        title: `Collection ${n}`,
        imageCount: 0,
      };
      return {
        collections: [...state.collections, newCol],
        currentCollectionId: id,
      };
    }),
  setCurrentCollectionId: (id) => set({ currentCollectionId: id }),
  hasAttemptedFirstSend: false,
  setHasAttemptedFirstSend: (value) => set({ hasAttemptedFirstSend: value }),
  showImportApiKeyModal: false,
  setShowImportApiKeyModal: (open) => set({ showImportApiKeyModal: open }),
}));
