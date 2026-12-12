import { describe, expect, it } from 'vitest';

import { getFlowTemplate, listFlowTemplates } from './templates';
import { validateFlowForActivation } from './validate';

describe('starter flow templates', () => {
  it('includes the three ready-made forms', () => {
    for (const slug of ['enquiry_form', 'appointment_form', 'feedback_form']) {
      expect(getFlowTemplate(slug), slug).not.toBeNull();
    }
  });

  it.each(listFlowTemplates().map((t) => [t.slug, t] as const))(
    '%s has no activation errors',
    (_slug, tpl) => {
      const issues = validateFlowForActivation(
        {
          name: tpl.name,
          trigger_type: tpl.trigger_type,
          trigger_config: tpl.trigger_config as Record<string, unknown>,
          entry_node_id: tpl.entry_node_id,
        },
        tpl.nodes.map((n) => ({
          node_key: n.node_key,
          node_type: n.node_type,
          config: n.config as Record<string, unknown>,
        })),
      );
      expect(issues.filter((i) => i.severity === 'error')).toEqual([]);
    },
  );
});
