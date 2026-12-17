import type { TemplateButton } from '@/types';

/**
 * Ready-made WhatsApp templates for Indian small businesses, each written
 * in English, Hindi, Marathi and Hinglish (Roman-script Hindi) so the
 * owner can send them in their customers' language. Every template still
 * goes through Meta approval like any other, submitted under the language
 * code in LIBRARY_LANGUAGES.
 */
export type LibraryIndustry =
  | 'general'
  | 'coaching'
  | 'food'
  | 'fashion'
  | 'clinic'
  | 'realestate'
  | 'salon';

export type LibraryLanguage = 'en' | 'hi' | 'mr' | 'hinglish';

export const LIBRARY_LANGUAGES: ReadonlyArray<{
  id: LibraryLanguage;
  /** Shown in the gallery's language switcher, in its own script. */
  label: string;
  /** Meta template language code. Hinglish has none of its own; it has
   *  always been submitted as English. */
  metaLanguage: string;
}> = [
  { id: 'en', label: 'English', metaLanguage: 'en' },
  { id: 'hi', label: 'हिंदी', metaLanguage: 'hi' },
  { id: 'mr', label: 'मराठी', metaLanguage: 'mr' },
  { id: 'hinglish', label: 'Hinglish', metaLanguage: 'en' },
];

/** The gallery language that matches the app's UI language. */
export function libraryLanguageForLocale(locale: string): LibraryLanguage {
  if (locale.startsWith('hi')) return 'hi';
  if (locale.startsWith('mr')) return 'mr';
  return 'en';
}

export interface LibraryContent {
  title: string;
  body: string;
  samples: string[];
  footer?: string;
  buttons?: TemplateButton[];
}

export interface LibraryTemplate {
  id: string;
  industry: LibraryIndustry;
  /** Meta template name: lowercase, digits, underscores. The same name is
   *  submitted per language, as Meta expects for translations. */
  name: string;
  category: 'Marketing' | 'Utility';
  popular?: boolean;
  content: Record<LibraryLanguage, LibraryContent>;
}

/** A template's text in one language, plus the Meta language code. */
export function templateIn(
  tpl: LibraryTemplate,
  language: LibraryLanguage,
): LibraryContent & { metaLanguage: string } {
  const meta = LIBRARY_LANGUAGES.find((l) => l.id === language) ?? LIBRARY_LANGUAGES[0];
  return { ...tpl.content[language], metaLanguage: meta.metaLanguage };
}

export const LIBRARY_INDUSTRIES: { id: LibraryIndustry; label: string }[] = [
  { id: 'general', label: 'All shops' },
  { id: 'coaching', label: 'Coaching' },
  { id: 'food', label: 'Bakery & food' },
  { id: 'fashion', label: 'Boutique' },
  { id: 'clinic', label: 'Clinic' },
  { id: 'realestate', label: 'Real estate' },
  { id: 'salon', label: 'Salon' },
];

const STOP: Record<LibraryLanguage, string> = {en: "Reply STOP to opt out", hi: "सदस्यता छोड़ने के लिए STOP लिखें", mr: "सदस्यत्व रद्द करण्यासाठी STOP पाठवा", hinglish: "Reply STOP to opt out"};

const quickReplies = (...texts: string[]): TemplateButton[] =>
  texts.map((text) => ({ type: 'QUICK_REPLY', text }));

/** Meta name of the library template Live Chat suggests after 24 hours. */
export const FOLLOW_UP_TEMPLATE_NAME = 'follow_up_enquiry';

export const TEMPLATE_LIBRARY: LibraryTemplate[] = [
  {
    id: 'g-welcome',
    industry: 'general',
    name: 'welcome_new_customer',
    category: 'Utility',
    popular: true,
    content: {
      en: {
        title: "Welcome new customer",
        body: "Hello {{1}}! Thank you for messaging us 🙏 What would you like to know about?",
        samples: ["Aarav"],
        footer: STOP.en,
      },
      hi: {
        title: "नए ग्राहक का स्वागत",
        body: "नमस्ते {{1}} जी! हमें मैसेज करने के लिए धन्यवाद 🙏 आप किस बारे में जानना चाहते हैं?",
        samples: ["आरव"],
        footer: STOP.hi,
      },
      mr: {
        title: "नवीन ग्राहकाचे स्वागत",
        body: "नमस्कार {{1}}! आम्हाला मेसेज केल्याबद्दल धन्यवाद 🙏 तुम्हाला कशाबद्दल माहिती हवी आहे?",
        samples: ["आरव"],
        footer: STOP.mr,
      },
      hinglish: {
        title: "Welcome new customer",
        body: "Namaste {{1}} ji! Humein message karne ke liye shukriya 🙏 Aap kis cheez ke baare mein jaanna chahte hain?",
        samples: ["Aarav"],
        footer: STOP.hinglish,
      },
    },
  },
  {
    // Re-opens a chat after the 24-hour window. Live Chat suggests it when
    // an account has no approved templates of its own.
    id: 'g-followup',
    industry: 'general',
    name: 'follow_up_enquiry',
    category: 'Utility',
    popular: true,
    content: {
      en: {
        title: "Follow up on an enquiry",
        body: "Hi {{1}}, following up on your enquiry with us. Reply to this message and we'll help you right away 🙏",
        samples: ["Aarav"],
      },
      hi: {
        title: "पूछताछ पर फ़ॉलो-अप",
        body: "नमस्ते {{1}} जी, आपकी पूछताछ के बारे में फ़ॉलो-अप कर रहे हैं। इस मैसेज का जवाब दें, हम तुरंत आपकी मदद करेंगे 🙏",
        samples: ["आरव"],
      },
      mr: {
        title: "चौकशीचा फॉलो-अप",
        body: "नमस्कार {{1}}, तुमच्या चौकशीबद्दल फॉलो-अप करत आहोत. या मेसेजला उत्तर द्या, आम्ही लगेच मदत करू 🙏",
        samples: ["आरव"],
      },
      hinglish: {
        title: "Follow up on an enquiry",
        body: "Namaste {{1}} ji, aapki enquiry ke baare mein follow-up kar rahe hain. Is message ka reply karein, hum turant madad karenge 🙏",
        samples: ["Aarav"],
      },
    },
  },
  {
    // Chases a quotation after the 24-hour window. Start My Day sends it
    // when staff tap "Resend quote" on a quote follow-up.
    id: 'g-quote-followup',
    industry: 'general',
    name: 'quote_followup',
    category: 'Utility',
    popular: true,
    content: {
      en: {
        title: "Follow up on a quotation",
        body: "Hi {{1}}, following up on quotation {{2}} we shared with you. Reply to this message if you have any questions or want to go ahead 🙏",
        samples: ["Aarav", "PI-2026-27/0012"],
      },
      hi: {
        title: "कोटेशन पर फ़ॉलो-अप",
        body: "नमस्ते {{1}} जी, हमने आपको जो कोटेशन {{2}} भेजा था, उसके बारे में फ़ॉलो-अप कर रहे हैं। कोई सवाल हो या आगे बढ़ना हो तो इस मैसेज का जवाब दें 🙏",
        samples: ["आरव", "PI-2026-27/0012"],
      },
      mr: {
        title: "कोटेशनचा फॉलो-अप",
        body: "नमस्कार {{1}}, आम्ही पाठवलेल्या कोटेशन {{2}} बद्दल फॉलो-अप करत आहोत. काही प्रश्न असल्यास किंवा पुढे जायचे असल्यास या मेसेजला उत्तर द्या 🙏",
        samples: ["आरव", "PI-2026-27/0012"],
      },
      hinglish: {
        title: "Follow up on a quotation",
        body: "Namaste {{1}} ji, humne aapko quotation {{2}} bheja tha, uske baare mein follow-up kar rahe hain. Koi sawaal ho ya aage badhna ho toh is message ka reply karein 🙏",
        samples: ["Aarav", "PI-2026-27/0012"],
      },
    },
  },
  {
    id: 'g-payment',
    industry: 'general',
    name: 'payment_reminder_upi',
    category: 'Utility',
    popular: true,
    content: {
      en: {
        title: "Payment reminder (UPI)",
        body: "Hi {{1}}, your payment of ₹{{2}} is pending. Please pay by UPI to {{3}} and share the screenshot after paying 🙏",
        samples: ["Aarav", "1500", "shop@upi"],
        footer: STOP.en,
      },
      hi: {
        title: "पेमेंट रिमाइंडर (UPI)",
        body: "नमस्ते {{1}}, आपका ₹{{2}} का पेमेंट बाकी है। कृपया UPI से {{3}} पर भेजें और पेमेंट के बाद स्क्रीनशॉट शेयर करें 🙏",
        samples: ["आरव", "1500", "shop@upi"],
        footer: STOP.hi,
      },
      mr: {
        title: "पेमेंट आठवण (UPI)",
        body: "नमस्कार {{1}}, तुमचे ₹{{2}} चे पेमेंट बाकी आहे. कृपया UPI ने {{3}} वर पाठवा आणि पेमेंटनंतर स्क्रीनशॉट शेअर करा 🙏",
        samples: ["आरव", "1500", "shop@upi"],
        footer: STOP.mr,
      },
      hinglish: {
        title: "Payment reminder (UPI)",
        body: "Hi {{1}}, aapka ₹{{2}} ka payment pending hai. UPI se bhej dein: {{3}}. Payment ke baad screenshot share kar dijiye 🙏",
        samples: ["Aarav", "1500", "shop@upi"],
        footer: STOP.hinglish,
      },
    },
  },
  {
    id: 'g-festival',
    industry: 'general',
    name: 'festival_offer',
    category: 'Marketing',
    popular: true,
    content: {
      en: {
        title: "Festival offer",
        body: "Happy {{1}}! 🪔 This festive season, enjoy a special offer on {{2}}: {{3}}. Reply to order or know more.",
        samples: ["Diwali", "all products", "10% off"],
        footer: STOP.en,
        buttons: quickReplies("Send me details"),
      },
      hi: {
        title: "त्योहार ऑफ़र",
        body: "{{1}} की शुभकामनाएँ! 🪔 इस त्योहार पर {{2}} पर खास ऑफ़र: {{3}}। ऑर्डर या जानकारी के लिए जवाब दें।",
        samples: ["दिवाली", "सभी प्रोडक्ट", "10% छूट"],
        footer: STOP.hi,
        buttons: quickReplies("मुझे जानकारी चाहिए"),
      },
      mr: {
        title: "सणाची ऑफर",
        body: "{{1}} च्या शुभेच्छा! 🪔 या सणानिमित्त {{2}} वर खास ऑफर: {{3}}. ऑर्डर किंवा माहितीसाठी उत्तर द्या.",
        samples: ["दिवाळी", "सर्व उत्पादने", "10% सूट"],
        footer: STOP.mr,
        buttons: quickReplies("मला माहिती हवी"),
      },
      hinglish: {
        title: "Festival offer",
        body: "{{1}} ki shubhkamnayein! 🪔 Is festival par {{2}} par special offer: {{3}}. Order ya details ke liye reply karein.",
        samples: ["Diwali", "sabhi products", "10% off"],
        footer: STOP.hinglish,
        buttons: quickReplies("Mujhe details chahiye"),
      },
    },
  },
  {
    id: 'g-thanks',
    industry: 'general',
    name: 'thank_you_purchase',
    category: 'Utility',
    content: {
      en: {
        title: "Thank you after purchase",
        body: "Thank you {{1}}! We have received your order/payment ✅ If you have any questions, just ask in this chat.",
        samples: ["Aarav"],
        footer: STOP.en,
      },
      hi: {
        title: "खरीदारी के बाद धन्यवाद",
        body: "धन्यवाद {{1}} जी! आपका ऑर्डर/पेमेंट मिल गया है ✅ कोई भी सवाल हो तो इसी चैट में पूछ सकते हैं।",
        samples: ["आरव"],
        footer: STOP.hi,
      },
      mr: {
        title: "खरेदीनंतर धन्यवाद",
        body: "धन्यवाद {{1}}! तुमची ऑर्डर/पेमेंट मिळाली आहे ✅ काही प्रश्न असल्यास याच चॅटमध्ये विचारा.",
        samples: ["आरव"],
        footer: STOP.mr,
      },
      hinglish: {
        title: "Thank you after purchase",
        body: "Dhanyavaad {{1}} ji! Aapka order/payment mil gaya ✅ Koi bhi sawal ho to is chat mein poochh sakte hain.",
        samples: ["Aarav"],
        footer: STOP.hinglish,
      },
    },
  },
  {
    id: 'c-demo',
    industry: 'coaching',
    name: 'free_demo_class',
    category: 'Marketing',
    popular: true,
    content: {
      en: {
        title: "Free demo class invite",
        body: "Hi {{1}}, the free demo class for {{2}} is on {{3}} 📚 Reply to confirm your seat.",
        samples: ["Aarav", "Class 10 Maths", "Sunday 5 PM"],
        footer: STOP.en,
        buttons: quickReplies("Book my seat"),
      },
      hi: {
        title: "फ़्री डेमो क्लास का न्योता",
        body: "नमस्ते {{1}}, {{2}} की फ़्री डेमो क्लास {{3}} को है 📚 सीट पक्की करने के लिए जवाब दें।",
        samples: ["आरव", "कक्षा 10 गणित", "रविवार शाम 5 बजे"],
        footer: STOP.hi,
        buttons: quickReplies("सीट बुक करें"),
      },
      mr: {
        title: "मोफत डेमो क्लासचे आमंत्रण",
        body: "नमस्कार {{1}}, {{2}} चा मोफत डेमो क्लास {{3}} ला आहे 📚 जागा निश्चित करण्यासाठी उत्तर द्या.",
        samples: ["आरव", "इयत्ता 10 गणित", "रविवार संध्याकाळी 5"],
        footer: STOP.mr,
        buttons: quickReplies("जागा बुक करा"),
      },
      hinglish: {
        title: "Free demo class invite",
        body: "Hi {{1}}, {{2}} ki free demo class {{3}} ko hai 📚 Seat confirm karne ke liye reply karein.",
        samples: ["Aarav", "Class 10 Maths", "Sunday 5 PM"],
        footer: STOP.hinglish,
        buttons: quickReplies("Seat book karein"),
      },
    },
  },
  {
    id: 'c-fee',
    industry: 'coaching',
    name: 'fee_reminder',
    category: 'Utility',
    content: {
      en: {
        title: "Fee reminder",
        body: "Hello {{1}}, the fee of ₹{{3}} for {{2}} is due by {{4}}. Please let us know once you have paid 🙏",
        samples: ["Mr Sharma", "Aarav", "3000", "the 10th"],
        footer: STOP.en,
      },
      hi: {
        title: "फ़ीस रिमाइंडर",
        body: "नमस्ते {{1}} जी, {{2}} की ₹{{3}} फ़ीस {{4}} तक जमा करनी है। पेमेंट के बाद हमें बता दीजिए 🙏",
        samples: ["शर्मा", "आरव", "3000", "10 तारीख"],
        footer: STOP.hi,
      },
      mr: {
        title: "फी आठवण",
        body: "नमस्कार {{1}}, {{2}} ची ₹{{3}} फी {{4}} पर्यंत भरायची आहे. पेमेंट केल्यावर आम्हाला कळवा 🙏",
        samples: ["शर्मा", "आरव", "3000", "10 तारीख"],
        footer: STOP.mr,
      },
      hinglish: {
        title: "Fee reminder",
        body: "Namaste {{1}} ji, {{2}} ki ₹{{3}} fees {{4}} tak due hai. Payment karne ke baad humein bata dijiye 🙏",
        samples: ["Sharma", "Aarav", "3000", "10th"],
        footer: STOP.hinglish,
      },
    },
  },
  {
    id: 'c-result',
    industry: 'coaching',
    name: 'test_result_update',
    category: 'Utility',
    content: {
      en: {
        title: "Test result update",
        body: "Hello {{1}}, {{2}}'s test result is out. Score: {{3}}. Reply for detailed feedback.",
        samples: ["Mr Sharma", "Aarav", "82/100"],
        footer: STOP.en,
      },
      hi: {
        title: "टेस्ट रिज़ल्ट अपडेट",
        body: "नमस्ते {{1}} जी, {{2}} का टेस्ट रिज़ल्ट आ गया है। स्कोर: {{3}}। विस्तार से फ़ीडबैक के लिए जवाब दें।",
        samples: ["शर्मा", "आरव", "82/100"],
        footer: STOP.hi,
      },
      mr: {
        title: "चाचणी निकाल",
        body: "नमस्कार {{1}}, {{2}} चा चाचणी निकाल आला आहे. गुण: {{3}}. सविस्तर अभिप्रायासाठी उत्तर द्या.",
        samples: ["शर्मा", "आरव", "82/100"],
        footer: STOP.mr,
      },
      hinglish: {
        title: "Test result update",
        body: "Hi {{1}} ji, {{2}} ka test result aa gaya hai. Score: {{3}}. Detail feedback ke liye reply karein.",
        samples: ["Sharma", "Aarav", "82/100"],
        footer: STOP.hinglish,
      },
    },
  },
  {
    id: 'f-order',
    industry: 'food',
    name: 'order_confirmation_food',
    category: 'Utility',
    popular: true,
    content: {
      en: {
        title: "Order confirmation",
        body: "Hi {{1}}, your order is confirmed ✅ {{2}}: ₹{{3}}. Delivery/pickup: {{4}}. Thank you! 🎂",
        samples: ["Aarav", "Chocolate cake 1kg", "900", "Tomorrow 5 PM"],
        footer: STOP.en,
      },
      hi: {
        title: "ऑर्डर कन्फ़र्मेशन",
        body: "नमस्ते {{1}}, आपका ऑर्डर कन्फ़र्म हो गया ✅ {{2}}: ₹{{3}}। डिलीवरी/पिकअप: {{4}}। धन्यवाद! 🎂",
        samples: ["आरव", "चॉकलेट केक 1 किलो", "900", "कल शाम 5 बजे"],
        footer: STOP.hi,
      },
      mr: {
        title: "ऑर्डर निश्चिती",
        body: "नमस्कार {{1}}, तुमची ऑर्डर निश्चित झाली ✅ {{2}}: ₹{{3}}. डिलिव्हरी/पिकअप: {{4}}. धन्यवाद! 🎂",
        samples: ["आरव", "चॉकलेट केक 1 किलो", "900", "उद्या संध्याकाळी 5"],
        footer: STOP.mr,
      },
      hinglish: {
        title: "Order confirmation",
        body: "Hi {{1}}, aapka order confirm ho gaya ✅ {{2}} — ₹{{3}}. Delivery/pickup: {{4}}. Dhanyavaad! 🎂",
        samples: ["Aarav", "Chocolate cake 1kg", "900", "Kal 5 PM"],
        footer: STOP.hinglish,
      },
    },
  },
  {
    id: 'f-menu',
    industry: 'food',
    name: 'todays_special',
    category: 'Marketing',
    content: {
      en: {
        title: "Today's special",
        body: "Today's special 🍰 {{1}} for just ₹{{2}}! Reply to order. Limited stock.",
        samples: ["Mawa cake", "450"],
        footer: STOP.en,
        buttons: quickReplies("I want to order"),
      },
      hi: {
        title: "आज का स्पेशल",
        body: "आज का स्पेशल 🍰 {{1}} सिर्फ़ ₹{{2}} में! ऑर्डर करने के लिए जवाब दें। स्टॉक सीमित है।",
        samples: ["मावा केक", "450"],
        footer: STOP.hi,
        buttons: quickReplies("ऑर्डर करना है"),
      },
      mr: {
        title: "आजचे स्पेशल",
        body: "आजचे स्पेशल 🍰 {{1}} फक्त ₹{{2}} मध्ये! ऑर्डर करण्यासाठी उत्तर द्या. स्टॉक मर्यादित.",
        samples: ["मावा केक", "450"],
        footer: STOP.mr,
        buttons: quickReplies("ऑर्डर करायची आहे"),
      },
      hinglish: {
        title: "Today's special",
        body: "Aaj ka special 🍰 {{1}} sirf ₹{{2}} mein! Order karne ke liye reply karein. Limited stock.",
        samples: ["Mawa cake", "450"],
        footer: STOP.hinglish,
        buttons: quickReplies("Order karna hai"),
      },
    },
  },
  {
    id: 'f-birthday',
    industry: 'food',
    name: 'birthday_cake_reminder',
    category: 'Marketing',
    content: {
      en: {
        title: "Birthday cake reminder",
        body: "Hi {{1}}, {{2}}'s birthday is coming up 🎉 Order a custom cake now and we'll deliver it on time.",
        samples: ["Aarav", "Riya"],
        footer: STOP.en,
      },
      hi: {
        title: "बर्थडे केक रिमाइंडर",
        body: "नमस्ते {{1}}, {{2}} का जन्मदिन आने वाला है 🎉 कस्टम केक के लिए अभी ऑर्डर करें, हम समय पर डिलीवर करेंगे।",
        samples: ["आरव", "रिया"],
        footer: STOP.hi,
      },
      mr: {
        title: "वाढदिवस केक आठवण",
        body: "नमस्कार {{1}}, {{2}} चा वाढदिवस जवळ आला आहे 🎉 कस्टम केकसाठी आताच ऑर्डर करा, आम्ही वेळेवर डिलिव्हर करू.",
        samples: ["आरव", "रिया"],
        footer: STOP.mr,
      },
      hinglish: {
        title: "Birthday cake reminder",
        body: "Hi {{1}}, {{2}} ka birthday aa raha hai 🎉 Custom cake ke liye abhi order karein, hum time par deliver karenge.",
        samples: ["Aarav", "Riya"],
        footer: STOP.hinglish,
      },
    },
  },
  {
    id: 'b-new',
    industry: 'fashion',
    name: 'new_collection',
    category: 'Marketing',
    popular: true,
    content: {
      en: {
        title: "New collection",
        body: "Hi {{1}}, our new {{2}} collection has arrived 👗 Reply to see the photos.",
        samples: ["Aarav", "wedding"],
        footer: STOP.en,
        buttons: quickReplies("Send photos"),
      },
      hi: {
        title: "नया कलेक्शन",
        body: "नमस्ते {{1}}, हमारा नया {{2}} कलेक्शन आ गया है 👗 फ़ोटो देखने के लिए जवाब दें।",
        samples: ["आरव", "शादी"],
        footer: STOP.hi,
        buttons: quickReplies("फ़ोटो भेजिए"),
      },
      mr: {
        title: "नवीन कलेक्शन",
        body: "नमस्कार {{1}}, आमचे नवीन {{2}} कलेक्शन आले आहे 👗 फोटो पाहण्यासाठी उत्तर द्या.",
        samples: ["आरव", "लग्न"],
        footer: STOP.mr,
        buttons: quickReplies("फोटो पाठवा"),
      },
      hinglish: {
        title: "New collection",
        body: "Hi {{1}}, hamara naya {{2}} collection aa gaya hai 👗 Photos dekhne ke liye reply karein.",
        samples: ["Aarav", "wedding"],
        footer: STOP.hinglish,
        buttons: quickReplies("Photos bhejiye"),
      },
    },
  },
  {
    id: 'b-ready',
    industry: 'fashion',
    name: 'stitching_ready',
    category: 'Utility',
    content: {
      en: {
        title: "Stitching ready",
        body: "Hello {{1}}, your {{2}} is ready ✅ You can pick it up from the shop. Balance: ₹{{3}}.",
        samples: ["Mrs Sharma", "blouse", "800"],
        footer: STOP.en,
      },
      hi: {
        title: "सिलाई तैयार",
        body: "नमस्ते {{1}} जी, आपका {{2}} तैयार है ✅ आप दुकान से ले जा सकते हैं। बाकी रकम: ₹{{3}}।",
        samples: ["शर्मा", "ब्लाउज़", "800"],
        footer: STOP.hi,
      },
      mr: {
        title: "शिलाई तयार",
        body: "नमस्कार {{1}}, तुमचा {{2}} तयार आहे ✅ दुकानातून घेऊन जाऊ शकता. बाकी रक्कम: ₹{{3}}.",
        samples: ["शर्मा", "ब्लाउज", "800"],
        footer: STOP.mr,
      },
      hinglish: {
        title: "Stitching ready",
        body: "Namaste {{1}} ji, aapka {{2}} ready hai ✅ Shop se pick up kar sakte hain. Balance: ₹{{3}}.",
        samples: ["Sharma", "blouse", "800"],
        footer: STOP.hinglish,
      },
    },
  },
  {
    id: 'cl-appt',
    industry: 'clinic',
    name: 'appointment_reminder',
    category: 'Utility',
    popular: true,
    content: {
      en: {
        title: "Appointment reminder",
        body: "Hello {{1}}, you have an appointment with Dr. {{3}} tomorrow at {{2}}. Please reply to confirm 🙏",
        samples: ["Mr Sharma", "5 PM", "Patil"],
        footer: STOP.en,
        buttons: quickReplies("Confirm", "Reschedule"),
      },
      hi: {
        title: "अपॉइंटमेंट रिमाइंडर",
        body: "नमस्ते {{1}} जी, कल {{2}} बजे डॉ. {{3}} के साथ आपका अपॉइंटमेंट है। पक्का करने के लिए जवाब दें 🙏",
        samples: ["शर्मा", "शाम 5", "पाटिल"],
        footer: STOP.hi,
        buttons: quickReplies("पक्का करें", "समय बदलें"),
      },
      mr: {
        title: "अपॉइंटमेंट आठवण",
        body: "नमस्कार {{1}}, उद्या {{2}} वाजता डॉ. {{3}} यांच्यासोबत तुमची अपॉइंटमेंट आहे. निश्चित करण्यासाठी उत्तर द्या 🙏",
        samples: ["शर्मा", "संध्याकाळी 5", "पाटील"],
        footer: STOP.mr,
        buttons: quickReplies("निश्चित करा", "वेळ बदला"),
      },
      hinglish: {
        title: "Appointment reminder",
        body: "Namaste {{1}} ji, kal {{2}} baje Dr. {{3}} ke saath aapka appointment hai. Confirm karne ke liye reply karein 🙏",
        samples: ["Sharma", "5 PM", "Patil"],
        footer: STOP.hinglish,
        buttons: quickReplies("Confirm", "Reschedule"),
      },
    },
  },
  {
    id: 'cl-followup',
    industry: 'clinic',
    name: 'followup_visit',
    category: 'Utility',
    content: {
      en: {
        title: "Follow-up visit",
        body: "Hello {{1}}, your follow-up check-up is due on {{2}}. Reply to book a time.",
        samples: ["Mr Sharma", "Monday"],
        footer: STOP.en,
      },
      hi: {
        title: "फ़ॉलो-अप विज़िट",
        body: "नमस्ते {{1}} जी, आपका फ़ॉलो-अप चेक-अप {{2}} को है। समय बुक करने के लिए जवाब दें।",
        samples: ["शर्मा", "सोमवार"],
        footer: STOP.hi,
      },
      mr: {
        title: "फॉलो-अप भेट",
        body: "नमस्कार {{1}}, तुमची फॉलो-अप तपासणी {{2}} ला आहे. वेळ बुक करण्यासाठी उत्तर द्या.",
        samples: ["शर्मा", "सोमवार"],
        footer: STOP.mr,
      },
      hinglish: {
        title: "Follow-up visit",
        body: "Hi {{1}} ji, aapka follow-up check-up {{2}} ko due hai. Time book karne ke liye reply karein.",
        samples: ["Sharma", "Monday"],
        footer: STOP.hinglish,
      },
    },
  },
  {
    id: 'r-visit',
    industry: 'realestate',
    name: 'site_visit_invite',
    category: 'Marketing',
    popular: true,
    content: {
      en: {
        title: "Site visit invite",
        body: "Hello {{1}}, we can arrange a site visit to {{2}} on {{3}} 🏠 What time suits you?",
        samples: ["Mr Gupta", "Green Heights", "Saturday"],
        footer: STOP.en,
        buttons: quickReplies("Book a visit"),
      },
      hi: {
        title: "साइट विज़िट का न्योता",
        body: "नमस्ते {{1}} जी, {{2}} की साइट विज़िट {{3}} को करवा सकते हैं 🏠 आपको कौन-सा समय ठीक रहेगा?",
        samples: ["गुप्ता", "ग्रीन हाइट्स", "शनिवार"],
        footer: STOP.hi,
        buttons: quickReplies("विज़िट बुक करें"),
      },
      mr: {
        title: "साइट भेटीचे आमंत्रण",
        body: "नमस्कार {{1}}, {{2}} ची साइट भेट {{3}} ला ठरवू शकतो 🏠 तुम्हाला कोणती वेळ सोयीची आहे?",
        samples: ["गुप्ता", "ग्रीन हाइट्स", "शनिवार"],
        footer: STOP.mr,
        buttons: quickReplies("भेट बुक करा"),
      },
      hinglish: {
        title: "Site visit invite",
        body: "Namaste {{1}} ji, {{2}} ka site visit {{3}} ko arrange kar sakte hain 🏠 Aapko kaunsa time suit karega?",
        samples: ["Gupta", "Green Heights", "Saturday"],
        footer: STOP.hinglish,
        buttons: quickReplies("Visit book karein"),
      },
    },
  },
  {
    id: 'r-price',
    industry: 'realestate',
    name: 'property_details',
    category: 'Marketing',
    content: {
      en: {
        title: "Property details",
        body: "Hi {{1}}, {{2}}: {{3}}, price ₹{{4}}. Reply for the brochure and location.",
        samples: ["Mr Gupta", "Green Heights", "2 BHK, Pune", "55 lakh"],
        footer: STOP.en,
      },
      hi: {
        title: "प्रॉपर्टी की जानकारी",
        body: "नमस्ते {{1}}, {{2}}: {{3}}, कीमत ₹{{4}}। ब्रोशर और लोकेशन के लिए जवाब दें।",
        samples: ["गुप्ता", "ग्रीन हाइट्स", "2 BHK, पुणे", "55 लाख"],
        footer: STOP.hi,
      },
      mr: {
        title: "मालमत्तेची माहिती",
        body: "नमस्कार {{1}}, {{2}}: {{3}}, किंमत ₹{{4}}. ब्रोशर आणि लोकेशनसाठी उत्तर द्या.",
        samples: ["गुप्ता", "ग्रीन हाइट्स", "2 BHK, पुणे", "55 लाख"],
        footer: STOP.mr,
      },
      hinglish: {
        title: "Property details",
        body: "Hi {{1}}, {{2}} — {{3}}, price ₹{{4}}. Brochure aur location ke liye reply karein.",
        samples: ["Gupta", "Green Heights", "2 BHK, Pune", "55 lakh"],
        footer: STOP.hinglish,
      },
    },
  },
  {
    id: 's-appt',
    industry: 'salon',
    name: 'salon_booking_confirmation',
    category: 'Utility',
    popular: true,
    content: {
      en: {
        title: "Booking confirmation",
        body: "Hi {{1}}, your {{2}} booking for {{3}} is confirmed ✅ See you then 💇",
        samples: ["Aarav", "haircut", "Sunday 4 PM"],
        footer: STOP.en,
      },
      hi: {
        title: "बुकिंग कन्फ़र्मेशन",
        body: "नमस्ते {{1}}, {{3}} के लिए आपकी {{2}} की बुकिंग पक्की है ✅ समय पर आइए, हम इंतज़ार करेंगे 💇",
        samples: ["आरव", "हेयरकट", "रविवार शाम 4 बजे"],
        footer: STOP.hi,
      },
      mr: {
        title: "बुकिंग निश्चिती",
        body: "नमस्कार {{1}}, {{3}} साठी तुमची {{2}} ची बुकिंग निश्चित आहे ✅ वेळेवर या, आम्ही वाट पाहू 💇",
        samples: ["आरव", "हेअरकट", "रविवार दुपारी 4"],
        footer: STOP.mr,
      },
      hinglish: {
        title: "Booking confirmation",
        body: "Hi {{1}}, aapki {{2}} ki booking {{3}} ke liye confirm hai ✅ Time par aaiye, hum intezaar karenge 💇",
        samples: ["Aarav", "haircut", "Sunday 4 PM"],
        footer: STOP.hinglish,
      },
    },
  },
  {
    id: 's-offer',
    industry: 'salon',
    name: 'salon_we_miss_you',
    category: 'Marketing',
    content: {
      en: {
        title: "We miss you offer",
        body: "Hi {{1}}, it's been a while since your last visit 💇 This week, get {{3}} off on {{2}}. Reply to book.",
        samples: ["Aarav", "facial", "20%"],
        footer: STOP.en,
      },
      hi: {
        title: "आपकी याद आई ऑफ़र",
        body: "नमस्ते {{1}}, काफ़ी समय से आप नहीं आए 💇 इस हफ़्ते {{2}} पर {{3}} की छूट। बुक करने के लिए जवाब दें।",
        samples: ["आरव", "फ़ेशियल", "20%"],
        footer: STOP.hi,
      },
      mr: {
        title: "तुमची आठवण आली ऑफर",
        body: "नमस्कार {{1}}, बऱ्याच दिवसांत तुम्ही आला नाहीत 💇 या आठवड्यात {{2}} वर {{3}} सूट. बुक करण्यासाठी उत्तर द्या.",
        samples: ["आरव", "फेशियल", "20%"],
        footer: STOP.mr,
      },
      hinglish: {
        title: "We miss you offer",
        body: "Hi {{1}}, kaafi time se aap nahi aaye 💇 Is hafte {{2}} par {{3}} off. Book karne ke liye reply karein.",
        samples: ["Aarav", "facial", "20%"],
        footer: STOP.hinglish,
      },
    },
  },
];

/** Templates for one industry; the "All shops" tab shows everything. */
export function libraryFor(industry: LibraryIndustry): LibraryTemplate[] {
  if (industry === 'general') return TEMPLATE_LIBRARY;
  return TEMPLATE_LIBRARY.filter(
    (t) => t.industry === industry || t.industry === 'general',
  );
}

/** Maps the demo/business type onto a gallery tab. */
export function industryForBusinessType(type: string | null | undefined): LibraryIndustry {
  switch (type) {
    case 'coaching':
    case 'coaching_center':
    case 'tuition':
      return 'coaching';
    case 'bakery':
    case 'home_baker':
    case 'restaurant':
    case 'food':
      return 'food';
    case 'boutique':
    case 'fashion':
      return 'fashion';
    case 'clinic':
    case 'doctor':
      return 'clinic';
    case 'real_estate':
      return 'realestate';
    case 'salon':
      return 'salon';
    default:
      return 'general';
  }
}
