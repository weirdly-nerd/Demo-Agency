"use client";

import * as React from "react";

/**
 * Lightweight, privacy-safe client telemetry hook (no PII, no third-party network calls).
 * Records runtime errors and unhandled rejections to a bounded window ring buffer
 * (`window.__tbcTelemetry`) for local diagnostics and optional future shipping.
 */
export function Telemetry() {
  React.useEffect(() => {
    const buffer: Array<{ kind: string; message: string; at: number }> = [];
    const push = (kind: string, message: string) => {
      buffer.push({ kind, message: message.slice(0, 240), at: Date.now() });
      if (buffer.length > 25) buffer.shift();
      (window as unknown as { __tbcTelemetry?: typeof buffer }).__tbcTelemetry = buffer;
    };

    const onError = (event: ErrorEvent) => {
      push("error", event.message || "Unknown error");
    };
    const onRejection = (event: PromiseRejectionEvent) => {
      push("unhandledrejection", String(event.reason ?? "Rejected promise"));
    };

    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);

  return null;
}
