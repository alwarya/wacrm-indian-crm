export type DetectedLanguage = 'Hindi' | 'Hinglish' | 'English';

export const AI_FALLBACK_NEEDS_HUMAN_REPLY =
  'Let me check with owner and revert 🙏';

export const AI_SAFETY_SYSTEM_RULES = [
  'LANGUAGE RULE: Always reply in the exact same language/script as the customer (Hindi Devanagari, Hinglish Roman Hindi, or English).',
  'HARD SAFETY RULES:',
  '1. NEVER promise or approve any discount, bargain, or custom price reduction.',
  '2. NEVER confirm receipt of a payment, UPI transfer, or order payment.',
  '3. NEVER invent or guess a price that is not explicitly in the business knowledge base.',
  `4. If the customer asks for a discount, asks to confirm payment, or you are unsure of any price/detail, reply ONLY with: "${AI_FALLBACK_NEEDS_HUMAN_REPLY}"`,
].join('\n');

const HINGLISH_HINTS = [
  'kya',
  'hai',
  'hain',
  'kitna',
  'kitne',
  'kitni',
  'bhaiya',
  'didi',
  'maam',
  'sir',
  'milega',
  'milegi',
  'chahiye',
  'bhejo',
  'bhej',
  'kab',
  'aaj',
  'kal',
  'jama',
  'karna',
  'karni',
  'mein',
  'me',
  'ka',
  'ki',
  'ke',
  'ji',
  'paisa',
  'paise',
  'rupay',
];

export function detectCustomerLanguage(text: string): DetectedLanguage {
  const trimmed = (text || '').trim();
  if (!trimmed) return 'English';
  if (/[\u0900-\u097F]/.test(trimmed)) return 'Hindi';
  const words = trimmed.toLowerCase().split(/\W+/);
  if (words.some((w) => HINGLISH_HINTS.includes(w))) return 'Hinglish';
  return 'English';
}

const DISCOUNT_REGEX =
  /\b(discount|less|bargain|offer|cheap|sasta|kam\s*kar|chhoot|negotiate)\b|%/i;
const PAYMENT_REGEX =
  /\b(paid|payment\s*done|bhej\s*diya|gpay|google\s*pay|phonepe|paytm|upi\s*done|transaction|utr|screenshot|receipt)\b/i;

export interface SafeAiReplyResult {
  reply: string;
  needsHuman: boolean;
  reason?: 'discount' | 'payment' | 'unsure';
  language: DetectedLanguage;
}

export function evaluateAiSafetyAndReply(params: {
  customerText: string;
  businessName: string;
  products?: Array<{ name: string; price: number }>;
}): SafeAiReplyResult {
  const { customerText, businessName, products = [] } = params;
  const language = detectCustomerLanguage(customerText);

  if (DISCOUNT_REGEX.test(customerText)) {
    return {
      reply: AI_FALLBACK_NEEDS_HUMAN_REPLY,
      needsHuman: true,
      reason: 'discount',
      language,
    };
  }

  if (PAYMENT_REGEX.test(customerText)) {
    return {
      reply: AI_FALLBACK_NEEDS_HUMAN_REPLY,
      needsHuman: true,
      reason: 'payment',
      language,
    };
  }

  const lower = customerText.toLowerCase();
  const matchedProduct = products.find((p) => {
    const tokens = p.name.toLowerCase().split(/\s+/).filter((t) => t.length > 2);
    return tokens.some((t) => lower.includes(t));
  });

  if (matchedProduct) {
    const priceStr = `₹${matchedProduct.price.toLocaleString('en-IN')}`;
    if (language === 'Hindi') {
      return {
        reply: `नमस्ते! ${businessName} में आपका स्वागत है। ${matchedProduct.name} का मूल्य ${priceStr} है। क्या हम आगे की जानकारी साझा करें? 🙏`,
        needsHuman: false,
        language,
      };
    }
    if (language === 'Hinglish') {
      return {
        reply: `Namaste! ${businessName} mein swagat hai. ${matchedProduct.name} ka price ${priceStr} hai. Kya main details aur availability share karun? 🙏`,
        needsHuman: false,
        language,
      };
    }
    return {
      reply: `Hello! Welcome to ${businessName}. ${matchedProduct.name} is priced at ${priceStr}. Would you like to proceed or book? 🙏`,
      needsHuman: false,
      language,
    };
  }

  // If asking for price/rate/fees without matching a known product -> do NOT invent price!
  if (/\b(price|rate|cost|fees|fee|kitne|kitna|charge|charges)\b/i.test(lower)) {
    return {
      reply: AI_FALLBACK_NEEDS_HUMAN_REPLY,
      needsHuman: true,
      reason: 'unsure',
      language,
    };
  }

  if (language === 'Hindi') {
    return {
      reply: `नमस्ते! ${businessName} से संपर्क करने के लिए धन्यवाद। कृपया बताएं कि आप किस उत्पाद या सेवा के बारे में जानना चाहते हैं? 🙏`,
      needsHuman: false,
      language,
    };
  }
  if (language === 'Hinglish') {
    return {
      reply: `Namaste! ${businessName} mein aapka swagat hai. Batayiye aapko kis product ya service ki jankari chahiye? 🙏`,
      needsHuman: false,
      language,
    };
  }
  return {
    reply: `Hello! Thanks for messaging ${businessName}. How can we help you today? 🙏`,
    needsHuman: false,
    language,
  };
}
