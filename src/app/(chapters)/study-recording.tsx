"use client";

import { useEffect } from "react";

let activeParticipant: string | undefined;

export function useStudyRecording({ appId, participantId }: { appId?: string; participantId: string | null }) {
  useEffect(() => {
    if (!appId || !participantId) return;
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

}

const recordedEvents = new Set<string>();

export async function trackStudyEvent(participantId: string, event: string) {
  try {
    const { default: LogRocket } = await import("logrocket");
    if (activeParticipant !== participantId) return;

    const key = `toporme:study-event:${participantId}:${event}`;
    if (recordedEvents.has(key)) return;
    try {
      if (sessionStorage.getItem(key)) return;
    } catch {
      // Fall back to in-memory deduplication.
    }
    LogRocket.track(event);
    recordedEvents.add(key);
    sessionStorage.setItem(key, "1");
  } catch {
    // Analytics must not interrupt the worksheet.
  }
}
