import { createHash } from "node:crypto";
import FlowStep from "../flow-step";
import { participantSessionId } from "../progress";
import { isUsabilityChapter } from "../usability";
import ChapterFlow from "./chapter-flow";
import StudyRecording from "./study-recording";

export default async function ChapterPage({
  step, initialTutorialStage, initialLatihanOpen,
}: { step: "pengantar" | "tutorial" | "latihan"; initialTutorialStage?: number; initialLatihanOpen?: boolean }) {
  const participant = await participantSessionId();
  const storageScope = participant ? createHash("sha256").update(participant).digest("hex") : null;
  const appId = process.env.LOGROCKET_APP_ID?.trim() ||
    (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_GIT_COMMIT_REF === "pilot" ? "xwafee/toporme" : undefined);

  return (
    <FlowStep step={step} title={step}>
      {(progress, position) => (
        <>
          {storageScope && appId && position.researchConsent && isUsabilityChapter(position.progress) && (
            <StudyRecording appId={appId} participantId={storageScope} />
          )}
          <ChapterFlow progress={progress} initialTutorialStage={initialTutorialStage}
            initialLatihanOpen={initialLatihanOpen} storageScope={storageScope} />
        </>
      )}
    </FlowStep>
  );
}
