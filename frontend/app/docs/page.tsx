import { DocsIntroContent } from "@/components/docs/DocsIntroContent";
import { AuthSection } from "@/components/docs/AuthSection";
import { ChatCompletionsSection } from "@/components/docs/ChatCompletionsSection";
import { EmbeddingsSection } from "@/components/docs/EmbeddingsSection";
import { ImageGenerationSection } from "@/components/docs/ImageGenerationSection";
import { TextToSpeechSection } from "@/components/docs/TextToSpeechSection";
import { SpeechToTextSection } from "@/components/docs/SpeechToTextSection";
import { ModerationsSection } from "@/components/docs/ModerationsSection";
import { ResponsesSection } from "@/components/docs/ResponsesSection";
import { ModelsSection } from "@/components/docs/ModelsSection";
import { UsageStatisticsSection } from "@/components/docs/UsageStatisticsSection";
import { ResourcesSection } from "@/components/docs/ResourcesSection";

export default function DocsPage() {
  return (
    <>
      <DocsIntroContent />
      <AuthSection />
      <ChatCompletionsSection />
      <EmbeddingsSection />
      <ImageGenerationSection />
      <TextToSpeechSection />
      <SpeechToTextSection />
      <ModerationsSection />
      <ResponsesSection />
      <ModelsSection />
      <UsageStatisticsSection />
      <ResourcesSection />
    </>
  );
}
