import { describe, expect, it } from 'vitest';
import {
  BUSINESS_BLUEPRINTS,
  createCustomBusinessDemoSeed,
} from '@/lib/demo/custom-business';
import type { DemoBusinessType } from '@/lib/demo/mode';

describe('Custom Business Demo Seed & Start My Day Follow-up Targets', () => {
  const allTypes = Object.keys(BUSINESS_BLUEPRINTS) as DemoBusinessType[];

  it('generates valid contacts, conversations, deals, and follow-up tasks for all 10 business types', () => {
    expect(allTypes).toHaveLength(10);

    for (const businessType of allTypes) {
      const seed = createCustomBusinessDemoSeed({
        businessName: `Test ${businessType}`,
        businessType,
        ownerName: 'Rajesh',
        city: 'Nagpur',
      });

      expect(seed.contacts).toHaveLength(28);
      expect(seed.conversations).toHaveLength(18);
      expect(seed.deals).toHaveLength(10);
      expect(seed.broadcasts).toHaveLength(2);
      expect(seed.follow_up_tasks.length).toBeGreaterThanOrEqual(4);

      const contactIds = new Set(seed.contacts.map((c) => c.id));
      const convContactIds = new Set(seed.conversations.map((c) => c.contact_id));

      for (const task of seed.follow_up_tasks) {
        expect(contactIds.has(task.contact_id)).toBe(true);
        expect(convContactIds.has(task.contact_id)).toBe(true);
        expect(task.status).toBe('open');
      }
    }
  });
});
