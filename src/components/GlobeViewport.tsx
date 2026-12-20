"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import type { EarthGlobeProps } from "./EarthGlobe";
import { UI_TEXT } from "@/lib/i18n";

type GlobeErrorKind = "webgl" | "timeout" | "generic";
type GlobeStatus = "loading" | "ready" | "error";

interface ErrorBoundaryProps {
  onError: (detail: string) => void;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class GlobeErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error("[GlobeErrorBoundary] Caught 3D engine error:", error);
    this.props.onError(error?.message || "Unexpected 3D rendering error");
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

const INIT_WATCHDOG_MS = 12_000;

export type GlobeViewportProps = Omit<EarthGlobeProps, "onReady" | "onInitError" | "onRetry">;

export default function GlobeViewport(props: GlobeViewportProps) {
  const { lang } = props;
  const t = UI_TEXT[lang];

  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<GlobeStatus>("loading");
  const [errorKind, setErrorKind] = useState<GlobeErrorKind | null>(null);
  const [errorDetail, setErrorDetail] = useState<string | null>(null);
  const [LoadedGlobe, setLoadedGlobe] = useState<React.ComponentType<EarthGlobeProps> | null>(null);

  const handleReady = useCallback(() => {
    setStatus("ready");
    setErrorKind(null);
    setErrorDetail(null);
  }, []);

  const handleInitError = useCallback((kind: "webgl" | "generic", detail?: string) => {
    setStatus("error");
    setErrorKind(kind);
    setErrorDetail(detail ? detail.slice(0, 200) : null);
  }, []);

  const handleBoundaryError = useCallback((detail: string) => {
    setStatus("error");
    setErrorKind("generic");
    setErrorDetail(detail.slice(0, 200));
  }, []);

  const handleRetry = useCallback(() => {
    setErrorKind(null);
    setErrorDetail(null);
    setStatus("loading");
    setAttempt((prev) => prev + 1);
  }, []);

  // Load EarthGlobe strictly on the client, isolated from HUD shell
  useEffect(() => {
    let active = true;
    import("./EarthGlobe")
      .then((mod) => {
        if (!active) return;
        setLoadedGlobe(() => mod.default);
      })
      .catch((err) => {
        if (!active) return;
        console.error("[GlobeViewport] Failed to load EarthGlobe chunk:", err);
        setStatus("error");
        setErrorKind("generic");
        setErrorDetail(err instanceof Error ? err.message.slice(0, 200) : "Chunk load failed");
      });

    return () => {
      active = false;
    };
  }, [attempt]);

  // Watchdog prevents infinite loading if chunk load or WebGL initialization hangs
  useEffect(() => {
    if (status !== "loading") return;
    const timer = setTimeout(() => {
      setStatus("error");
      setErrorKind("timeout");
      setErrorDetail(null);
    }, INIT_WATCHDOG_MS);

    return () => clearTimeout(timer);
  }, [status, attempt]);

  const errorMessage =
    errorKind === "webgl"
      ? t.globeErrorWebgl
      : errorKind === "timeout"
        ? t.globeErrorTimeout
        : t.globeErrorGeneric;

  return (
    <div className="globe-viewport">
      {LoadedGlobe && status !== "error" && (
        <GlobeErrorBoundary key={`boundary-${attempt}`} onError={handleBoundaryError}>
          <LoadedGlobe
            key={`globe-${attempt}`}
            {...props}
            onReady={handleReady}
            onInitError={handleInitError}
            onRetry={handleRetry}
          />
        </GlobeErrorBoundary>
      )}

      {status === "loading" && (
        <div className="globe-loading" role="status" aria-live="polite">
          <div className="globe-spinner" />
          <p>{t.globeLoading}</p>
        </div>
      )}

      {status === "error" && (
        <div className="globe-error-overlay" role="alert">
          <div className="globe-error-card">
            <AlertTriangle size={24} color="#fbbf24" />
            <h3>{t.globeErrorTitle}</h3>
            <p>{errorMessage}</p>
            {errorDetail && <code className="globe-error-detail">{errorDetail}</code>}
            <button
              id="btn-retry-globe"
              type="button"
              className="webgl-restore-btn"
              onClick={handleRetry}
              style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
            >
              <RotateCcw size={14} />
              <span>{t.globeRetryBtn}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
