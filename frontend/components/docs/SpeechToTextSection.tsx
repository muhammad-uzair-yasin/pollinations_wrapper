import { DocEndpointSection } from "./DocEndpointSection";
import { CodeExamplesTabs } from "./CodeExamplesTabs";
import { ParamTable } from "./ParamTable";
import {
  sttCurl,
  sttPython,
  sttNode,
  sttFetch,
} from "./docs-snippets";
import { sttParams } from "./stt-params";

const STT_TABS = [
  { id: "curl", label: "cURL", code: sttCurl },
  { id: "python", label: "Python", code: sttPython },
  { id: "node", label: "Node.js", code: sttNode },
  { id: "fetch", label: "Fetch", code: sttFetch },
];

export function SpeechToTextSection() {
  return (
    <DocEndpointSection
      id="speech-to-text"
      title="Speech-to-Text"
      method="POST"
      path="/v1/audio/transcriptions"
      description="Transcribe audio to text."
    >
      <h3 className="text-lg font-semibold text-white mb-3">Code Examples</h3>
      <CodeExamplesTabs tabs={STT_TABS} />
      <h3 className="text-lg font-semibold text-white mt-8 mb-3">Parameters</h3>
      <ParamTable rows={sttParams} />
    </DocEndpointSection>
  );
}
