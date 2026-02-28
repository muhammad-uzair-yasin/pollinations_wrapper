import { DocEndpointSection } from "./DocEndpointSection";
import { CodeExamplesTabs } from "./CodeExamplesTabs";
import { usageCurl, usageFetch } from "./docs-snippets";

const USAGE_TABS = [
  { id: "curl", label: "cURL", code: usageCurl },
  { id: "fetch", label: "Fetch", code: usageFetch },
];

export function UsageStatisticsSection() {
  return (
    <DocEndpointSection
      id="usage-statistics"
      title="Usage Statistics"
      method="GET"
      path="/account/usage"
      description="View API usage and consumption metrics."
    >
      <h3 className="text-lg font-semibold text-white mb-3">Code Examples</h3>
      <CodeExamplesTabs tabs={USAGE_TABS} />
    </DocEndpointSection>
  );
}
