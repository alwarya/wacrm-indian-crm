"use client";

import { ErrorScreen } from "@/components/error-screen";

// Replaces the root layout when it fails, so it must render its own <html>.
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#f2f6f7" }}>
        <ErrorScreen error={error} />
      </body>
    </html>
  );
}
