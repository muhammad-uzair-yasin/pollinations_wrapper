import { DocEndpointSection } from "./DocEndpointSection";
import { CodeExamplesTabs } from "./CodeExamplesTabs";
import {
  responsesStreamingFetch,
  responsesStreamingCurl,
} from "./docs-snippets";

const RESPONSES_TABS = [
  { id: "curl", label: "cURL", code: responsesStreamingCurl },
  { id: "fetch", label: "Fetch", code: responsesStreamingFetch },
];

export function ResponsesSection() {
  return (
    <DocEndpointSection
      id="responses"
      title="Responses"
      description="API responses are JSON by default. For chat completions you can request streaming by setting stream: true; the response is then delivered as server-sent events (SSE), which you can consume by reading the response body as a stream."
    >
      <h3 className="text-lg font-semibold text-white mb-3">Code Examples</h3>
      <CodeExamplesTabs tabs={RESPONSES_TABS} />
    </DocEndpointSection>
  );
}
