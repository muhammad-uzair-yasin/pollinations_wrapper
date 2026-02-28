import { DocEndpointSection } from "./DocEndpointSection";
import { CodeExamplesTabs } from "./CodeExamplesTabs";
import { ParamTable } from "./ParamTable";
import {
  ttsCurl,
  ttsPython,
  ttsNode,
  ttsFetch,
} from "./docs-snippets";
import { ttsParams } from "./tts-params";

const TTS_TABS = [
  { id: "curl", label: "cURL", code: ttsCurl },
  { id: "python", label: "Python", code: ttsPython },
  { id: "node", label: "Node.js", code: ttsNode },
  { id: "fetch", label: "Fetch", code: ttsFetch },
];

export function TextToSpeechSection() {
  return (
    <DocEndpointSection
      id="text-to-speech"
      title="Text-to-Speech"
      method="POST"
      path="/v1/audio/speech"
      description="Convert text to natural-sounding speech."
    >
      <h3 className="text-lg font-semibold text-white mb-3">Code Examples</h3>
      <CodeExamplesTabs tabs={TTS_TABS} />
      <h3 className="text-lg font-semibold text-white mt-8 mb-3">Parameters</h3>
      <ParamTable rows={ttsParams} />
    </DocEndpointSection>
  );
}
