"use client";

import { useEffect } from "react";

let activeParticipant: string | undefined;

export default function StudyRecording({ appId, participantId }: { appId: string; participantId: string }) {
  useEffect(() => {
    let cancelled = false;

    void import("logrocket").then(({ default: LogRocket }) => {
      if (cancelled || activeParticipant === participantId) return;

      const ownerKey = `toporme:logrocket-owner:${appId}`;
      let previousParticipant = activeParticipant;
      try {
        previousParticipant ??= localStorage.getItem(ownerKey) ?? undefined;
        localStorage.setItem(ownerKey, participantId);
      } catch {
        // Storage may be blocked by the browser.
      }

      if (activeParticipant === undefined) {
        LogRocket.init(appId, {
          dom: { inputSanitizer: true },
          network: { isEnabled: false },
          console: { isEnabled: false },
          shouldCaptureIP: false,
        });
      }
      if (previousParticipant && previousParticipant !== participantId) {
        LogRocket.startNewSession();
      }
      LogRocket.identify(participantId);
      activeParticipant = participantId;
    }).catch(() => {
      // Recording must not block the chapter if the SDK fails to load.
    });

    return () => { cancelled = true; };
  }, [appId, participantId]);

  return null;
}
