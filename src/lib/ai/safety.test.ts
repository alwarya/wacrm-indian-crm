import { describe, expect, it } from 'vitest';
import {
  AI_FALLBACK_NEEDS_HUMAN_REPLY,
  detectCustomerLanguage,
  evaluateAiSafetyAndReply,
} from '@/lib/ai/safety';

describe('AI Safety Rules & Language Matching', () => {
  it('detects Hindi, Hinglish, and English', () => {
    expect(detectCustomerLanguage('नमस्ते, फीस कितनी है?')).toBe('Hindi');
    expect(detectCustomerLanguage('Bhaiya lehenga ka price kya hai?')).toBe('Hinglish');
    expect(detectCustomerLanguage('Hello, are you open today?')).toBe('English');
  });

  it('never promises a discount and flags Needs Human', () => {
    const res = evaluateAiSafetyAndReply({
      customerText: 'Bhaiya thoda discount milega kya?',
      businessName: 'Sharma Boutique',
      products: [{ name: 'Bridal Lehenga', price: 18500 }],
    });
    expect(res.needsHuman).toBe(true);
    expect(res.reply).toBe(AI_FALLBACK_NEEDS_HUMAN_REPLY);
  });

  it('never confirms payment and flags Needs Human', () => {
    const res = evaluateAiSafetyAndReply({
      customerText: 'I paid ₹5000 on GPay, please confirm payment done',
      businessName: 'Sharma Boutique',
    });
    expect(res.needsHuman).toBe(true);
    expect(res.reply).toBe(AI_FALLBACK_NEEDS_HUMAN_REPLY);
  });

  it('never invents prices for unknown products', () => {
    const res = evaluateAiSafetyAndReply({
      customerText: 'Custom sherwani ka price kitna hoga?',
      businessName: 'Sharma Boutique',
      products: [{ name: 'Bridal Lehenga', price: 18500 }],
    });
    expect(res.needsHuman).toBe(true);
    expect(res.reply).toBe(AI_FALLBACK_NEEDS_HUMAN_REPLY);
  });

  it('replies in matching language for known products', () => {
    const res = evaluateAiSafetyAndReply({
      customerText: 'Bridal Lehenga kitne ka hai?',
      businessName: 'Sharma Boutique',
      products: [{ name: 'Bridal Lehenga', price: 18500 }],
    });
    expect(res.needsHuman).toBe(false);
    expect(res.language).toBe('Hinglish');
    expect(res.reply).toContain('18,500');
  });
});
