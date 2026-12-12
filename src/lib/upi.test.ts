import { describe, expect, it } from 'vitest';
import { buildUpiLink, isValidUpiId, normalizeUpiId } from './upi';

describe('upi', () => {
  it('validates common VPAs', () => {
    for (const v of ['sharma@okhdfcbank', 'priya.cakes@ybl', '9823011223@paytm', 'a-b_c@upi']) {
      expect(isValidUpiId(v)).toBe(true);
    }
  });

  it('rejects invalid VPAs', () => {
    for (const v of ['', 'nohandle', '@upi', 'a@', 'a b@upi', 'x@1bank', 'a@@upi', null, undefined]) {
      expect(isValidUpiId(v)).toBe(false);
    }
  });

  it('normalizes case and whitespace', () => {
    expect(normalizeUpiId('  Sharma@OkHDFCBank ')).toBe('sharma@okhdfcbank');
  });

  it('builds a link with the business VPA and encoded fields', () => {
    const link = buildUpiLink({
      upiId: 'Sharma@okhdfcbank',
      payeeName: "Priya's Cakes",
      amount: 18500,
      note: 'Order & Advance',
    });
    expect(link).toBe(
      'upi://pay?pa=sharma%40okhdfcbank&pn=Priya\'s%20Cakes&am=18500.00&cu=INR&tn=Order%20%26%20Advance',
    );
    expect(link).not.toContain('merchant@upi');
  });

  it('throws on invalid VPA', () => {
    expect(() => buildUpiLink({ upiId: 'bad', payeeName: 'x', amount: 1 })).toThrow();
  });
});
