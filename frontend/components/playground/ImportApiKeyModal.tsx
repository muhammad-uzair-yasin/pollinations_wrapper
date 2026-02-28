"use client";

import { usePlaygroundStore } from "@/store/use-playground-store";

export function ImportApiKeyModal() {
  const { showImportApiKeyModal, setShowImportApiKeyModal } =
    usePlaygroundStore();

  if (!showImportApiKeyModal) return null;

  const handleImport = () => {
    setShowImportApiKeyModal(false);
    // In a real app you would import the key from dashboard storage here
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="import-api-key-title"
    >
      <div className="w-full max-w-md rounded-xl bg-landing-card border border-white/10 shadow-xl p-6">
        <h2
          id="import-api-key-title"
          className="text-lg font-semibold text-white mb-3"
        >
          Import API Key
        </h2>
        <p className="text-sm text-white/80 mb-6">
          No API key is set. A key from the OmniGenAI Dashboard was found.
          Would you like to import it?
        </p>
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setShowImportApiKeyModal(false)}
            className="px-4 py-2 rounded-lg text-white/90 bg-landing-surface border border-white/10 hover:bg-white/10 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleImport}
            className="px-4 py-2 rounded-lg text-white bg-accent-from hover:opacity-90 transition-opacity"
          >
            Import
          </button>
        </div>
      </div>
    </div>
  );
}
