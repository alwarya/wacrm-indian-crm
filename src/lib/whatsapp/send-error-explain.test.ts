import { describe, expect, it } from "vitest";
import {
  explainSendError,
  isMetaSampleTemplate,
  parseMetaCode,
  sendErrorDetails,
  withoutSampleTemplates,
} from "./send-error-explain";

describe("isMetaSampleTemplate", () => {
  it("flags Meta's sample templates only", () => {
    expect(isMetaSampleTemplate("hello_world")).toBe(true);
    expect(isMetaSampleTemplate(" Hello_World ")).toBe(true);
    expect(isMetaSampleTemplate("sample_shipping_confirmation")).toBe(true);
    expect(isMetaSampleTemplate("follow_up_enquiry")).toBe(false);
    expect(isMetaSampleTemplate("hello_world_offer")).toBe(false);
    expect(isMetaSampleTemplate(null)).toBe(false);
  });

  it("filters a template list", () => {
    const list = [{ name: "hello_world" }, { name: "fee_reminder" }];
    expect(withoutSampleTemplates(list)).toEqual([{ name: "fee_reminder" }]);
  });
});

describe("parseMetaCode", () => {
  it("reads Meta's (#code) form", () => {
    expect(
      parseMetaCode(
        "Meta API error: (#131058) Hello World templates can only be sent from the Public Test Numbers",
      ),
    ).toBe(131058);
  });
  it("reads a leading code", () => {
    expect(parseMetaCode("131026: Recipient WhatsApp number unreachable")).toBe(131026);
  });
  it("returns null when there is no code", () => {
    expect(parseMetaCode("HTTP 500")).toBeNull();
    expect(parseMetaCode(null)).toBeNull();
  });
});

describe("explainSendError", () => {
  it("maps the hello_world failure from the raw toast text", () => {
    const info = explainSendError({
      raw: "Meta API error: (#131058) Hello World templates can only be sent from the Public Test Numbers",
    });
    expect(info).toMatchObject({ kind: "sample_template", action: "pick_template", code: 131058 });
  });

  it.each([
    [131047, "window_closed", "pick_template"],
    [132000, "template_params", "pick_template"],
    [132001, "template_missing", "open_templates"],
    [132015, "template_paused", "open_templates"],
    [131026, "undeliverable", "none"],
    [131056, "pair_rate_limit", "retry"],
    [130429, "rate_limit", "retry"],
    [131042, "payment", "none"],
    [131050, "opted_out", "none"],
    [190, "not_connected", "open_settings"],
    [131000, "temporary", "retry"],
  ])("maps #%i to %s", (code, kind, action) => {
    expect(explainSendError({ metaCode: code })).toMatchObject({ kind, action, code });
  });

  it("prefers the numeric code over the text", () => {
    expect(explainSendError({ metaCode: 131026, raw: "(#131058) x" }).kind).toBe("undeliverable");
  });

  it("maps our own send-route codes", () => {
    expect(explainSendError({ appCode: "window_closed", raw: "closed" }).kind).toBe("window_closed");
    expect(explainSendError({ appCode: "whatsapp_not_configured" }).kind).toBe("not_connected");
    expect(explainSendError({ appCode: "network", raw: "Failed to fetch" })).toMatchObject({
      kind: "network",
      action: "retry",
    });
  });

  it("falls back to a retryable unknown", () => {
    expect(explainSendError({ raw: "HTTP 500" })).toMatchObject({ kind: "unknown", action: "retry" });
  });
});

describe("sendErrorDetails", () => {
  it("drops our 'Meta API error:' prefix and keeps the code once", () => {
    const info = explainSendError({
      raw: "Meta API error: (#131058) Hello World templates can only be sent from the Public Test Numbers",
    });
    expect(sendErrorDetails(info)).toBe(
      "(#131058) Hello World templates can only be sent from the Public Test Numbers",
    );
  });
  it("adds the code when the text lacks it", () => {
    expect(sendErrorDetails(explainSendError({ metaCode: 131026, raw: "Message undeliverable" }))).toBe(
      "#131026 · Message undeliverable",
    );
    expect(sendErrorDetails(explainSendError({ metaCode: 131026 }))).toBe("#131026");
  });
});
