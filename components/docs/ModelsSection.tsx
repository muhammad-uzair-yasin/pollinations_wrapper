import { DocEndpointSection } from "./DocEndpointSection";
import { CodeExamplesTabs } from "./CodeExamplesTabs";
import { modelsCurl, modelsFetch, modelsNode } from "./docs-snippets";

const MODELS_TABS = [
  { id: "curl", label: "cURL", code: modelsCurl },
  { id: "fetch", label: "Fetch", code: modelsFetch },
  { id: "node", label: "Node.js", code: modelsNode },
];

export function ModelsSection() {
  return (
    <DocEndpointSection
      id="models"
      title="Models"
      method="GET"
      path="/v1/models"
      description="List available models and their capabilities."
    >
      <h3 className="text-lg font-semibold text-white mb-3">Code Examples</h3>
      <CodeExamplesTabs tabs={MODELS_TABS} />
    </DocEndpointSection>
  );
}
