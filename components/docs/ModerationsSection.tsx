import { DocEndpointSection } from "./DocEndpointSection";

export function ModerationsSection() {
  return (
    <DocEndpointSection
      id="moderations"
      title="Moderations"
      description="Check content for policy compliance and safety."
      method="POST"
      path="/v1/moderations"
    />
  );
}
