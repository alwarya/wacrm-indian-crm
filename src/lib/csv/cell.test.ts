import { describe, expect, it } from "vitest";
import { csvCell } from "./cell";

describe("csvCell", () => {
  it.each([
    ['=HYPERLINK("http://x")', `"'=HYPERLINK(""http://x"")"`],
    ["+91 98765", "'+91 98765"],
    ["-2+3", "'-2+3"],
    ["@SUM(A1)", "'@SUM(A1)"],
    ["\tcmd", "'\tcmd"],
  ])("neutralises a formula: %s", (input, out) => {
    expect(csvCell(input)).toBe(out);
  });

  it("quotes commas, quotes and newlines", () => {
    expect(csvCell('a,"b"\nc')).toBe('"a,""b""\nc"');
  });

  it("leaves plain values and empties alone", () => {
    expect(csvCell("Ravi Kumar")).toBe("Ravi Kumar");
    expect(csvCell(null)).toBe("");
    expect(csvCell(919876543210)).toBe("919876543210");
  });
});
