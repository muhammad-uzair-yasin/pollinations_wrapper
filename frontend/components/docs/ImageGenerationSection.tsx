import { DocEndpointSection } from "./DocEndpointSection";
import { CodeExamplesTabs } from "./CodeExamplesTabs";
import { ParamTable } from "./ParamTable";
import {
  imageCurl,
  imagePython,
  imageNode,
  imageFetch,
} from "./docs-snippets";
import { imageParams } from "./image-params";

const IMAGE_TABS = [
  { id: "curl", label: "cURL", code: imageCurl },
  { id: "python", label: "Python", code: imagePython },
  { id: "node", label: "Node.js", code: imageNode },
  { id: "fetch", label: "Fetch", code: imageFetch },
];

export function ImageGenerationSection() {
  return (
    <DocEndpointSection
      id="image-generation"
      title="Image Generation"
      method="POST"
      path="/v1/images/generations"
      description="Generate images from text prompts using the image generation API."
    >
      <h3 className="text-lg font-semibold text-white mb-3">Code Examples</h3>
      <CodeExamplesTabs tabs={IMAGE_TABS} />
      <h3 className="text-lg font-semibold text-white mt-8 mb-3">Parameters</h3>
      <ParamTable rows={imageParams} />
    </DocEndpointSection>
  );
}
