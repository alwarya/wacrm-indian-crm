"use client";

import { useEffect } from "react";

import { reloadOnceForChunkError } from "@/lib/errors/chunk-reload";

/**
 * Crash screen shared by the route and global error boundaries. It is plain
 * HTML with inline styles and no i18n or theme dependency, so it still
 * renders when those are the thing that failed.
 */
export function ErrorScreen({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset?: () => void;
}) {
  useEffect(() => {
    console.error("[error-boundary]", error);
    reloadOnceForChunkError(error);
  }, [error]);

  return (
    <div
      role="alert"
      style={{
        display: "flex",
        minHeight: "60vh",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: 440,
          width: "100%",
          textAlign: "center",
          background: "#fff",
          border: "1px solid #e4ecec",
          borderRadius: 16,
          padding: 28,
          color: "#111827",
        }}
      >
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>Something went wrong</h1>
        <p style={{ marginTop: 8, color: "#6b7280", fontSize: 15 }}>
          This page hit an error. Reloading usually fixes it. Your data is safe.
        </p>
        {error.message || error.digest ? (
          <p
            style={{
              marginTop: 12,
              padding: "8px 10px",
              borderRadius: 8,
              background: "#f2f6f7",
              color: "#374151",
              fontSize: 13,
              wordBreak: "break-word",
              textAlign: "left",
            }}
          >
            {error.message ? <span>{error.message}</span> : null}
            {error.digest ? (
              <span style={{ display: "block", marginTop: 4, color: "#6b7280" }}>Reference: {error.digest}</span>
            ) : null}
          </p>
        ) : null}
        <div style={{ marginTop: 20, display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              height: 44,
              padding: "0 20px",
              borderRadius: 8,
              border: 0,
              background: "#0b5d4f",
              color: "#fff",
              fontSize: 15,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Reload
          </button>
          {reset ? (
            <button
              type="button"
              onClick={reset}
              style={{
                height: 44,
                padding: "0 20px",
                borderRadius: 8,
                border: "1.5px solid #0b5d4f",
                background: "#fff",
                color: "#0b5d4f",
                fontSize: 15,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
