"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { MessageTemplate } from "@/types";
import { isMetaSampleTemplate } from "@/lib/whatsapp/send-error-explain";

export interface ApprovedTemplatesState {
  /** Approved templates the account can really send (Meta samples removed). */
  templates: MessageTemplate[];
  /** How many Meta sample templates (hello_world…) were hidden. */
  hiddenSamples: number;
  loading: boolean;
}

/**
 * The account's APPROVED templates, minus Meta's sample templates, which
 * fail with #131058 from any real number. Loads while `enabled` is true
 * and reloads each time it turns true again (e.g. the picker reopening).
 */
export function useApprovedTemplates(enabled: boolean): ApprovedTemplatesState {
  const [state, setState] = useState<ApprovedTemplatesState>({
    templates: [],
    hiddenSamples: 0,
    loading: true,
  });

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    (async () => {
      setState((prev) => ({ ...prev, loading: true }));
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        if (!cancelled) setState({ templates: [], hiddenSamples: 0, loading: false });
        return;
      }

      // Scope by RLS (message_templates_select → is_account_member), NOT by
      // user_id. Templates are account-owned, so filtering on the caller's
      // user_id hid templates that a teammate created.
      const { data, error } = await supabase
        .from("message_templates")
        .select("*")
        .eq("status", "APPROVED")
        .order("created_at", { ascending: false });

      if (cancelled) return;
      if (error) {
        console.error("Failed to fetch templates:", error);
        setState({ templates: [], hiddenSamples: 0, loading: false });
        return;
      }
      const all = (data as MessageTemplate[]) ?? [];
      const templates = all.filter((t) => !isMetaSampleTemplate(t.name));
      setState({
        templates,
        hiddenSamples: all.length - templates.length,
        loading: false,
      });
    })();
    return () => {
      cancelled = true;
    };
  }, [enabled]);

  return state;
}
