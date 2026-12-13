import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Realtime returns the existing channel for a repeated topic on the singleton
// browser client, and a second .on() after subscribe() throws. Hooks that more
// than one mounted component calls must therefore use a per-instance topic.
describe("shared realtime hooks use per-instance channel names", () => {
  for (const file of ["use-total-unread.ts", "use-presence.ts"]) {
    it(file, () => {
      const src = readFileSync(new URL(`./${file}`, import.meta.url), "utf8");
      expect(src).toMatch(/\.channel\(`[^`]*\$\{instanceId\}`\)/);
      expect(src).toContain("useId()");
    });
  }
});
