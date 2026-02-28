import { DocEndpointSection } from "./DocEndpointSection";

export function EmbeddingsSection() {
  return (
    <DocEndpointSection
      id="embeddings"
      title="Embeddings"
      description="Create embeddings for input text."
      method="POST"
      path="/v1/embeddings"
    />
  );
}
