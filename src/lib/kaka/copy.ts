// Every line Kaka sends on the click-first WhatsApp journey, in
// English (en), Hindi (hi), Hinglish (hl) and Marathi (mr).
//
// No price, discount or plan detail is typed here: they are read from
// knowledge.ts so a price change is made in one place. Button labels
// stay within Meta's 20-character limit and list rows within 24; the
// tests check both.

import { SUPPORT, TRIAL_DAYS, type Text3 } from '@/lib/pricing/config'
import { formatInr, KAKA_KNOWLEDGE, yearlyMonthsFree, type KakaKnowledge } from './knowledge'
import type { KakaLang } from './language'

type L = Record<KakaLang, string>

export type BizId =
  | 'kirana'
  | 'clothes'
  | 'mobile'
  | 'medical'
  | 'hardware'
  | 'salon'
  | 'clinic'
  | 'food'
  | 'wholesale'
  | 'other'

export const BIZ_IDS: readonly BizId[] = [
  'kirana', 'clothes', 'mobile', 'medical', 'hardware', 'salon', 'clinic', 'food', 'wholesale', 'other',
]

/** List-row titles (≤ 24 chars). Also used inside sentences. */
export const BIZ_LABELS: Record<BizId, L> = {
  kirana: { en: 'Kirana / General store', hi: 'किराना / जनरल स्टोर', hl: 'Kirana / General store', mr: 'किराणा / जनरल स्टोअर' },
  clothes: { en: 'Clothes / Boutique', hi: 'कपड़े / बुटीक', hl: 'Kapde / Boutique', mr: 'कपडे / बुटीक' },
  mobile: { en: 'Mobile / Electronics', hi: 'मोबाइल / इलेक्ट्रॉनिक्स', hl: 'Mobile / Electronics', mr: 'मोबाईल / इलेक्ट्रॉनिक्स' },
  medical: { en: 'Medical / Pharmacy', hi: 'मेडिकल / फार्मेसी', hl: 'Medical / Pharmacy', mr: 'मेडिकल / फार्मसी' },
  hardware: { en: 'Hardware / Paints', hi: 'हार्डवेयर / पेंट', hl: 'Hardware / Paint', mr: 'हार्डवेअर / पेंट' },
  salon: { en: 'Salon / Parlour', hi: 'सैलून / पार्लर', hl: 'Salon / Parlour', mr: 'सलून / पार्लर' },
  clinic: { en: 'Clinic / Doctor', hi: 'क्लिनिक / डॉक्टर', hl: 'Clinic / Doctor', mr: 'क्लिनिक / डॉक्टर' },
  food: { en: 'Restaurant / Sweets', hi: 'रेस्टोरेंट / मिठाई', hl: 'Restaurant / Mithai', mr: 'हॉटेल / मिठाई' },
  wholesale: { en: 'Wholesale / Distributor', hi: 'होलसेल / डिस्ट्रीब्यूटर', hl: 'Wholesale / Distributor', mr: 'होलसेल / वितरक' },
  other: { en: 'Something else', hi: 'कुछ और', hl: 'Kuch aur', mr: 'दुसरं काही' },
}

export type FaqId =
  | 'about'
  | 'pricing'
  | 'referral'
  | 'safety'
  | 'payments'
  | 'followups'
  | 'catalogue'
  | 'broadcast'
  | 'onboarding'
  | 'human'

export const FAQ_IDS: readonly FaqId[] = [
  'about', 'pricing', 'referral', 'safety', 'payments', 'followups', 'catalogue', 'broadcast', 'onboarding', 'human',
]

export const FAQ_LABELS: Record<FaqId, L> = {
  about: { en: 'What FolloUp does', hi: 'FolloUp क्या करता है', hl: 'FolloUp kya karta hai', mr: 'FolloUp काय करतं' },
  pricing: { en: 'Price and plans', hi: 'कीमत और प्लान', hl: 'Price aur plans', mr: 'किंमत आणि प्लॅन' },
  referral: { en: 'Referral reward', hi: 'रेफ़रल इनाम', hl: 'Referral inaam', mr: 'रेफरल बक्षीस' },
  safety: { en: 'WhatsApp ban safety', hi: 'WhatsApp बैन से सुरक्षा', hl: 'WhatsApp ban safety', mr: 'WhatsApp बॅन सुरक्षा' },
  payments: { en: 'Payment reminders', hi: 'पेमेंट रिमाइंडर', hl: 'Payment reminder', mr: 'पेमेंट रिमाइंडर' },
  followups: { en: 'Follow-ups', hi: 'फॉलो-अप', hl: 'Follow-up', mr: 'फॉलो-अप' },
  catalogue: { en: 'Product catalogue', hi: 'प्रोडक्ट लिस्ट', hl: 'Product list', mr: 'प्रॉडक्ट यादी' },
  broadcast: { en: 'Broadcast rules', hi: 'ब्रॉडकास्ट के नियम', hl: 'Broadcast ke rules', mr: 'ब्रॉडकास्टचे नियम' },
  onboarding: { en: 'How setup works', hi: 'सेटअप कैसे होता है', hl: 'Setup kaise hota hai', mr: 'सेटअप कसा होतो' },
  human: { en: 'Talk to a person', hi: 'टीम से बात करें', hl: 'Team se baat', mr: 'टीमशी बोला' },
}

export const LANG_PICK_LABEL: L = {
  en: 'Choose language', hi: 'भाषा चुनें', hl: 'Bhasha chunein', mr: 'भाषा निवडा',
}

export const BUTTONS = {
  demo: { en: 'See a demo', hi: 'डेमो देखें', hl: 'Demo dekhein', mr: 'डेमो पाहा' },
  pricing: { en: 'See the price', hi: 'दाम जानें', hl: 'Daam jaanein', mr: 'किंमत पाहा' },
  human: { en: 'Talk to a person', hi: 'टीम से बात करें', hl: 'Team se baat', mr: 'टीमशी बोला' },
  allPlans: { en: 'See all plans', hi: 'सारे प्लान देखें', hl: 'Saare plan dekhein', mr: 'सगळे प्लॅन पाहा' },
  menu: { en: 'Main menu', hi: 'मुख्य मेनू', hl: 'Main menu', mr: 'मुख्य मेनू' },
  startFree: { en: 'Start free', hi: 'फ़्री शुरू करें', hl: 'Free shuru karein', mr: 'मोफत सुरू करा' },
  bookCall: { en: 'Book a call', hi: 'कॉल बुक करें', hl: 'Call book karein', mr: 'कॉल बुक करा' },
  ask: { en: 'Ask a question', hi: 'सवाल पूछें', hl: 'Sawaal poochein', mr: 'प्रश्न विचारा' },
  consentYes: { en: 'Yes, please', hi: 'हाँ जी', hl: 'Haan ji', mr: 'हो जी' },
  consentNo: { en: 'Not now', hi: 'अभी नहीं', hl: 'Abhi nahi', mr: 'आत्ता नको' },
  morning: { en: 'Morning', hi: 'सुबह', hl: 'Subah', mr: 'सकाळी' },
  afternoon: { en: 'Afternoon', hi: 'दोपहर', hl: 'Dopahar', mr: 'दुपारी' },
  evening: { en: 'Evening', hi: 'शाम', hl: 'Shaam', mr: 'संध्याकाळी' },
  continue: { en: 'Continue', hi: 'आगे बढ़ें', hl: 'Aage badhein', mr: 'पुढे चला' },
  topics: { en: 'See topics', hi: 'विषय देखें', hl: 'Topics dekhein', mr: 'विषय पाहा' },
  shopType: { en: 'Choose shop type', hi: 'दुकान चुनें', hl: 'Dukaan chunein', mr: 'दुकान निवडा' },
} satisfies Record<string, L>

/** Grey footer, shown only on the topic list (first help), never on every message (≤ 60 chars). */
export const FOOTER: L = {
  en: 'Type anytime: menu · back · human',
  hi: 'कभी भी लिखें: menu · back · human',
  hl: 'Kabhi bhi likhein: menu · back · human',
  mr: 'केव्हाही लिहा: menu · back · human',
}

export function welcome(k: KakaKnowledge = KAKA_KNOWLEDGE): L {
  const n = k.persona.name
  const d = k.persona.nameDevanagari
  return {
    en: `Namaste! I'm ${n} from FolloUp 🙏\nI help shop owners reply to customers on WhatsApp, remember follow-ups and get payments on time.\n\nWhich language should we talk in?`,
    hi: `नमस्ते! मैं ${d}, FolloUp से 🙏\nदुकान वालों के लिए WhatsApp पर ग्राहकों को जवाब देना, फॉलो-अप याद रखना और समय पर पेमेंट लेना आसान करता हूँ।\n\nकिस भाषा में बात करें?`,
    hl: `Namaste! Main ${n}, FolloUp se 🙏\nDukaan walon ke liye WhatsApp par customers ko jawab dena, follow-up yaad rakhna aur time par payment lena aasaan karta hoon.\n\nKis bhasha mein baat karein?`,
    mr: `नमस्कार! मी ${d}, FolloUp कडून 🙏\nदुकानदारांसाठी WhatsApp वर ग्राहकांना उत्तर देणं, फॉलो-अप लक्षात ठेवणं आणि वेळेवर पेमेंट मिळवणं सोपं करतो.\n\nकोणत्या भाषेत बोलूया?`,
  }
}

export const LANG_SET: L = {
  en: "Okay, I'll talk in English.",
  hi: 'ठीक है, अब मैं हिंदी में बात करूँगा।',
  hl: 'Theek hai, ab Hinglish mein baat karenge.',
  mr: 'ठीक आहे, आता मराठीत बोलूया.',
}

/** Said right after a language is picked, before the next question. */
export const LANG_ACK: L = {
  en: "Lovely, let's talk in English 🙏",
  hi: 'बढ़िया जी, हिंदी में बात करते हैं 🙏',
  hl: 'Badhiya ji, Hinglish mein baat karte hain 🙏',
  mr: 'छान जी, मराठीत बोलूया 🙏',
}

export const ASK_BUSINESS: L = {
  en: 'Tell me, what kind of shop do you run?',
  hi: 'बताइए जी, आपकी दुकान किस चीज़ की है?',
  hl: 'Bataiye ji, aapki dukaan kis cheez ki hai?',
  mr: 'सांगा जी, तुमचं दुकान कशाचं आहे?',
}

/** A returning owner who says Hi again: welcome back, then pick up the open question. */
export const REWELCOME: L = {
  en: 'Namaste ji, Kaka is here again 🙏',
  hi: 'नमस्ते जी, काका फिर हाज़िर है 🙏',
  hl: 'Namaste ji, Kaka phir hazir hai 🙏',
  mr: 'नमस्कार जी, काका पुन्हा हजर आहे 🙏',
}

export const RESUME_LANG: L = {
  en: 'We were choosing a language. Which one is easiest for you?',
  hi: 'हम भाषा चुन रहे थे। आपको कौन सी भाषा आसान लगेगी?',
  hl: 'Hum bhasha chun rahe the. Aapko kaunsi bhasha easy lagegi?',
  mr: 'आपण भाषा निवडत होतो. तुम्हाला कोणती भाषा सोपी वाटेल?',
}

export const RESUME_BUSINESS: L = {
  en: 'We were talking about your shop. What kind of shop is it?',
  hi: 'हम आपकी दुकान की बात कर रहे थे। दुकान किस चीज़ की है?',
  hl: 'Hum aapki dukaan ki baat kar rahe the. Dukaan kis cheez ki hai?',
  mr: 'आपण तुमच्या दुकानाबद्दल बोलत होतो. दुकान कशाचं आहे?',
}

/** Typed text at the language step that names no language. */
export const LANG_HELP: L = {
  en: 'No problem ji 🙏 Pick a language below, or just type English, Hindi, Hinglish or Marathi.',
  hi: 'कोई बात नहीं जी 🙏 नीचे से भाषा चुन लीजिए, या लिख दीजिए: English, हिंदी, Hinglish या मराठी।',
  hl: 'Koi baat nahi ji 🙏 Neeche se bhasha chun lijiye, ya likh dijiye: English, Hindi, Hinglish ya Marathi.',
  mr: 'काही हरकत नाही जी 🙏 खालून भाषा निवडा, किंवा लिहा: English, हिंदी, Hinglish किंवा मराठी.',
}

export function mainMenu(biz: string | null): L {
  if (!biz) {
    return {
      en: 'What should I show you first?',
      hi: 'पहले क्या दिखाऊँ?',
      hl: 'Pehle kya dikhaun?',
      mr: 'आधी काय दाखवू?',
    }
  }
  return {
    en: `Nice, ${biz} 👍 I'll show you how your customers get answered on WhatsApp. What first?`,
    hi: `अच्छा जी, ${biz} 👍 आपके ग्राहकों को WhatsApp पर जवाब कैसे मिलेगा, ये दिखाता हूँ। पहले क्या देखेंगे?`,
    hl: `Achha ji, ${biz} 👍 Aapke customers ko WhatsApp par jawab kaise milega, ye dikhata hoon. Pehle kya dekhenge?`,
    mr: `बरं जी, ${biz} 👍 तुमच्या ग्राहकांना WhatsApp वर उत्तर कसं मिळेल ते दाखवतो. आधी काय पाहाल?`,
  }
}

interface DemoChat {
  /** What the customer writes. */
  customer: L
  /** What Kaka replies for the shop. */
  reply: L
}

/** One short sample chat per shop type, so a medical store never sees an atta order. */
const DEMO_CHATS: Record<BizId, DemoChat> = {
  kirana: {
    customer: {
      en: 'Bhaiya, 5 kg atta and 1 litre oil, can you send it home?',
      hi: 'भैया, 5 किलो आटा और 1 लीटर तेल घर भेज दोगे?',
      hl: 'Bhaiya, 5 kg atta aur 1 litre tel ghar bhej doge?',
      mr: 'दादा, 5 किलो पीठ आणि 1 लिटर तेल घरी पाठवाल का?',
    },
    reply: {
      en: "Yes ji, both are in stock 🙏 Send your address and I'll share the total with a UPI link.",
      hi: 'जी हाँ, दोनों हैं 🙏 पता भेज दीजिए, कुल बिल और UPI लिंक भेजता हूँ।',
      hl: 'Ji haan, dono hain 🙏 Address bhej dijiye, total aur UPI link bhejta hoon.',
      mr: 'हो जी, दोन्ही आहेत 🙏 पत्ता पाठवा, एकूण बिल आणि UPI लिंक पाठवतो.',
    },
  },
  clothes: {
    customer: {
      en: 'Is this kurti there in XL? What is the price?',
      hi: 'ये कुर्ती XL में है? कितने की है?',
      hl: 'Ye kurti XL mein hai? Kitne ki hai?',
      mr: 'ही कुर्ती XL मध्ये आहे का? किंमत किती?',
    },
    reply: {
      en: 'Yes ji, XL is there 🙏 Sending photos of 3 colours with their prices right now.',
      hi: 'जी हाँ, XL है 🙏 अभी 3 रंगों की फ़ोटो दाम के साथ भेजता हूँ।',
      hl: 'Ji haan, XL hai 🙏 Abhi 3 colour ki photo daam ke saath bhejta hoon.',
      mr: 'हो जी, XL आहे 🙏 आत्ता 3 रंगांचे फोटो किमतीसह पाठवतो.',
    },
  },
  mobile: {
    customer: {
      en: 'Is the 8 GB phone from your status still in stock? Will you take my old phone?',
      hi: 'आपके स्टेटस वाला 8 GB फ़ोन स्टॉक में है? पुराना फ़ोन एक्सचेंज होगा?',
      hl: 'Status wala 8 GB phone stock mein hai? Purana phone exchange hoga?',
      mr: 'स्टेटसवाला 8 GB फोन स्टॉकमध्ये आहे का? जुना फोन एक्सचेंज होईल का?',
    },
    reply: {
      en: "Yes ji, it's in stock 🙏 Send a photo of your old phone and we'll tell you its exchange value.",
      hi: 'जी हाँ, स्टॉक में है 🙏 पुराने फ़ोन की फ़ोटो भेजिए, एक्सचेंज वैल्यू बता देते हैं।',
      hl: 'Ji haan, stock mein hai 🙏 Purane phone ki photo bhejiye, exchange value bata dete hain.',
      mr: 'हो जी, स्टॉकमध्ये आहे 🙏 जुन्या फोनचा फोटो पाठवा, एक्सचेंजची किंमत सांगतो.',
    },
  },
  medical: {
    customer: {
      en: 'Sending my prescription photo. Are these medicines available?',
      hi: 'पर्ची की फ़ोटो भेज रहा हूँ, ये दवाइयाँ मिलेंगी?',
      hl: 'Prescription ki photo bhej raha hoon, ye dawaiyan milengi?',
      mr: 'चिठ्ठीचा फोटो पाठवतोय, ही औषधं मिळतील का?',
    },
    reply: {
      en: "Got the photo ji 🙏 We'll check stock and confirm in a few minutes. Will you pick up, or shall we deliver?",
      hi: 'फ़ोटो मिल गई जी 🙏 स्टॉक देखकर थोड़ी देर में बताते हैं। दुकान से लेंगे या घर भेजें?',
      hl: 'Photo mil gayi ji 🙏 Stock check karke thodi der mein batate hain. Dukaan se lenge ya ghar bhejein?',
      mr: 'फोटो मिळाला जी 🙏 स्टॉक पाहून थोड्या वेळात सांगतो. दुकानातून घ्याल की घरी पाठवू?',
    },
  },
  hardware: {
    customer: {
      en: 'Do you have 10 litres of white wall paint? Can you deliver to my site?',
      hi: '10 लीटर सफ़ेद दीवार वाला पेंट है? साइट पर डिलीवरी होगी?',
      hl: '10 litre white wall paint hai? Site par delivery hogi?',
      mr: '10 लिटर पांढरा भिंतीचा पेंट आहे का? साइटवर डिलिव्हरी होईल का?',
    },
    reply: {
      en: "Yes ji, we have it 🙏 Send the site address and I'll tell you the total and delivery time.",
      hi: 'जी हाँ, है 🙏 साइट का पता भेजिए, कुल बिल और डिलीवरी का समय बताता हूँ।',
      hl: 'Ji haan, hai 🙏 Site ka address bhejiye, total aur delivery ka time batata hoon.',
      mr: 'हो जी, आहे 🙏 साइटचा पत्ता पाठवा, एकूण बिल आणि डिलिव्हरीची वेळ सांगतो.',
    },
  },
  salon: {
    customer: {
      en: 'Can I get a haircut and facial on Sunday morning?',
      hi: 'रविवार सुबह हेयरकट और फ़ेशियल का टाइम मिलेगा?',
      hl: 'Sunday subah haircut aur facial ka time milega?',
      mr: 'रविवारी सकाळी हेअरकट आणि फेशियलची वेळ मिळेल का?',
    },
    reply: {
      en: "Yes ji 🙏 Sunday 11 am or 12 noon, which suits you? I'll note your name and we'll confirm.",
      hi: 'जी हाँ 🙏 रविवार 11 बजे या 12 बजे, कौन सा ठीक रहेगा? नाम नोट करके कन्फ़र्म करते हैं।',
      hl: 'Ji haan 🙏 Sunday 11 baje ya 12 baje, kaunsa theek rahega? Naam note karke confirm karte hain.',
      mr: 'हो जी 🙏 रविवारी 11 वाजता की 12 वाजता, कोणती वेळ सोयीची? नाव नोंदवून कन्फर्म करतो.',
    },
  },
  clinic: {
    customer: {
      en: 'Is the doctor available tomorrow evening? I want an appointment.',
      hi: 'कल शाम डॉक्टर साहब मिलेंगे? अपॉइंटमेंट चाहिए।',
      hl: 'Kal shaam doctor sahab milenge? Appointment chahiye.',
      mr: 'उद्या संध्याकाळी डॉक्टर भेटतील का? अपॉइंटमेंट हवी आहे.',
    },
    reply: {
      en: "Yes ji 🙏 Tomorrow 6 pm or 7 pm, which suits you? Send the patient's name and we'll confirm.",
      hi: 'जी हाँ 🙏 कल 6 बजे या 7 बजे, कौन सा ठीक रहेगा? मरीज़ का नाम भेजिए, कन्फ़र्म करते हैं।',
      hl: 'Ji haan 🙏 Kal 6 baje ya 7 baje, kaunsa theek rahega? Patient ka naam bhejiye, confirm karte hain.',
      mr: 'हो जी 🙏 उद्या 6 वाजता की 7 वाजता, कोणती वेळ सोयीची? रुग्णाचं नाव पाठवा, कन्फर्म करतो.',
    },
  },
  food: {
    customer: {
      en: 'Need 2 kg kaju katli and 20 samosas for Sunday 5 pm.',
      hi: 'रविवार 5 बजे के लिए 2 किलो काजू कतली और 20 समोसे चाहिए।',
      hl: 'Sunday 5 baje ke liye 2 kg kaju katli aur 20 samose chahiye.',
      mr: 'रविवारी 5 वाजता 2 किलो काजू कतली आणि 20 समोसे हवेत.',
    },
    reply: {
      en: "Noted ji 🙏 Pickup or delivery? I'll send the total and a UPI link to confirm the order.",
      hi: 'नोट कर लिया जी 🙏 लेने आएँगे या भेजें? कुल बिल और UPI लिंक भेजता हूँ, ऑर्डर पक्का।',
      hl: 'Note kar liya ji 🙏 Lene aayenge ya bhejein? Total aur UPI link bhejta hoon, order pakka.',
      mr: 'नोंद केली जी 🙏 घ्यायला याल की पाठवू? एकूण बिल आणि UPI लिंक पाठवतो, ऑर्डर पक्की.',
    },
  },
  wholesale: {
    customer: {
      en: 'What is your rate for 50 cartons? Can you send the rate list?',
      hi: '50 कार्टन का रेट क्या है? रेट लिस्ट भेजोगे?',
      hl: '50 carton ka rate kya hai? Rate list bhejoge?',
      mr: '50 कार्टनचा दर काय? दरपत्रक पाठवाल का?',
    },
    reply: {
      en: "Yes ji 🙏 Sending today's rate list now. Tell me the delivery town and I'll share the total.",
      hi: 'जी हाँ 🙏 आज की रेट लिस्ट अभी भेजता हूँ। डिलीवरी किस शहर में है, बताइए, कुल बता दूँगा।',
      hl: 'Ji haan 🙏 Aaj ki rate list abhi bhejta hoon. Delivery kis shehar mein hai, bataiye, total bata dunga.',
      mr: 'हो जी 🙏 आजचं दरपत्रक आत्ता पाठवतो. डिलिव्हरी कोणत्या शहरात ते सांगा, एकूण सांगतो.',
    },
  },
  other: {
    customer: {
      en: 'What are your timings? Can I come today?',
      hi: 'आपका टाइम क्या है? आज आ सकता हूँ?',
      hl: 'Aapka timing kya hai? Aaj aa sakta hoon?',
      mr: 'तुमची वेळ काय आहे? आज येऊ शकतो का?',
    },
    reply: {
      en: "Yes ji 🙏 We're open 10 am to 8 pm. Tell me what you need and we'll keep it ready.",
      hi: 'जी हाँ 🙏 सुबह 10 से रात 8 बजे तक खुले हैं। क्या चाहिए बताइए, तैयार रखते हैं।',
      hl: 'Ji haan 🙏 Subah 10 se raat 8 baje tak khule hain. Kya chahiye bataiye, ready rakhte hain.',
      mr: 'हो जी 🙏 सकाळी 10 ते रात्री 8 पर्यंत उघडं आहे. काय हवंय ते सांगा, तयार ठेवतो.',
    },
  },
}

/** Samples for shop types people often type that are not on the list. */
const EXTRA_DEMO_CHATS: Record<'coaching' | 'gym' | 'jewellery' | 'tailor', DemoChat> = {
  coaching: {
    customer: {
      en: 'What are the fees for the class 10 maths batch? Is there a demo class?',
      hi: '10वीं मैथ्स बैच की फ़ीस कितनी है? डेमो क्लास मिलेगी?',
      hl: '10th maths batch ki fees kitni hai? Demo class milegi?',
      mr: '10वी गणित बॅचची फी किती आहे? डेमो क्लास मिळेल का?',
    },
    reply: {
      en: "Yes ji 🙏 The demo class is free, this Saturday at 5 pm. Send the student's name and I'll share the fees and batch timings.",
      hi: 'जी हाँ 🙏 डेमो क्लास फ़्री है, इस शनिवार 5 बजे। छात्र का नाम भेजिए, फ़ीस और बैच का टाइम भेजता हूँ।',
      hl: 'Ji haan 🙏 Demo class free hai, is Saturday 5 baje. Student ka naam bhejiye, fees aur batch timing bhejta hoon.',
      mr: 'हो जी 🙏 डेमो क्लास मोफत आहे, या शनिवारी 5 वाजता. विद्यार्थ्याचं नाव पाठवा, फी आणि बॅचची वेळ पाठवतो.',
    },
  },
  gym: {
    customer: {
      en: 'What is the monthly fee? Can I try one day first?',
      hi: 'महीने की फ़ीस कितनी है? पहले एक दिन ट्राई कर सकता हूँ?',
      hl: 'Monthly fees kitni hai? Pehle ek din try kar sakta hoon?',
      mr: 'महिन्याची फी किती आहे? आधी एक दिवस ट्राय करू शकतो का?',
    },
    reply: {
      en: "Yes ji 🙏 The first day is free. Morning 6 to 10 or evening 5 to 9, which suits you? I'll send the fee chart too.",
      hi: 'जी हाँ 🙏 पहला दिन फ़्री है। सुबह 6 से 10 या शाम 5 से 9, कौन सा ठीक रहेगा? फ़ीस चार्ट भी भेजता हूँ।',
      hl: 'Ji haan 🙏 Pehla din free hai. Subah 6 se 10 ya shaam 5 se 9, kaunsa theek rahega? Fees chart bhi bhejta hoon.',
      mr: 'हो जी 🙏 पहिला दिवस मोफत. सकाळी 6 ते 10 की संध्याकाळी 5 ते 9, कोणती वेळ सोयीची? फीचा तक्ता पण पाठवतो.',
    },
  },
  jewellery: {
    customer: {
      en: "What is today's gold rate? Do you have light-weight earrings?",
      hi: 'आज सोने का भाव क्या है? हल्के वज़न के झुमके हैं?',
      hl: 'Aaj gold ka rate kya hai? Halke wazan ke jhumke hain?',
      mr: 'आज सोन्याचा भाव काय आहे? हलक्या वजनाचे झुमके आहेत का?',
    },
    reply: {
      en: "Yes ji 🙏 Sending today's rate and photos of 4 designs with their weight. Shall I keep them aside for you?",
      hi: 'जी हाँ 🙏 आज का भाव और 4 डिज़ाइन की फ़ोटो वज़न के साथ भेजता हूँ। आपके लिए अलग रख दूँ?',
      hl: 'Ji haan 🙏 Aaj ka rate aur 4 design ki photo wazan ke saath bhejta hoon. Aapke liye alag rakh doon?',
      mr: 'हो जी 🙏 आजचा भाव आणि 4 डिझाइनचे फोटो वजनासह पाठवतो. तुमच्यासाठी बाजूला ठेवू का?',
    },
  },
  tailor: {
    customer: {
      en: 'Can you stitch 2 blouses by Friday? How much will it cost?',
      hi: 'शुक्रवार तक 2 ब्लाउज़ सिल दोगे? कितना लगेगा?',
      hl: 'Friday tak 2 blouse sil doge? Kitna lagega?',
      mr: 'शुक्रवारपर्यंत 2 ब्लाउज शिवून द्याल का? किती लागतील?',
    },
    reply: {
      en: "Yes ji 🙏 Friday evening is fine. Come for measurements today, or send the old blouse. I'll note the order.",
      hi: 'जी हाँ 🙏 शुक्रवार शाम तक हो जाएगा। आज नाप देने आइए या पुराना ब्लाउज़ भेज दीजिए, ऑर्डर नोट कर लेता हूँ।',
      hl: 'Ji haan 🙏 Friday shaam tak ho jayega. Aaj naap dene aaiye ya purana blouse bhej dijiye, order note kar leta hoon.',
      mr: 'हो जी 🙏 शुक्रवारी संध्याकाळपर्यंत होईल. आज माप द्यायला या किंवा जुना ब्लाउज पाठवा, ऑर्डर नोंदवतो.',
    },
  },
}

/** A shop type in the owner's own words: the sample names it. */
function namedDemo(shop: string): DemoChat {
  return {
    customer: {
      en: `Are you open today? I need something from your ${shop}.`,
      hi: `आज खुले हैं? आपके ${shop} से कुछ चाहिए था।`,
      hl: `Aaj khule ho? Aapke ${shop} se kuch chahiye tha.`,
      mr: `आज उघडं आहे का? तुमच्या ${shop} मधून काही हवं होतं.`,
    },
    reply: {
      en: "Yes ji 🙏 Open till 8 pm today. Tell me what you need and I'll check and keep it ready.",
      hi: 'जी हाँ 🙏 आज रात 8 बजे तक खुले हैं। क्या चाहिए बताइए, देखकर तैयार रखते हैं।',
      hl: 'Ji haan 🙏 Aaj raat 8 baje tak khule hain. Kya chahiye bataiye, dekh kar ready rakhte hain.',
      mr: 'हो जी 🙏 आज रात्री 8 पर्यंत उघडं आहे. काय हवंय ते सांगा, पाहून तयार ठेवतो.',
    },
  }
}

const DEMO_FROM_CUSTOMER: L = {
  en: '👤 *Your customer, 10 pm*',
  hi: '👤 *आपका ग्राहक, रात 10 बजे*',
  hl: '👤 *Aapka customer, raat 10 baje*',
  mr: '👤 *तुमचा ग्राहक, रात्री 10 वाजता*',
}

const DEMO_FROM_KAKA: L = {
  en: '🤖 *Kaka, replying for you*',
  hi: '🤖 *आपकी तरफ़ से काका*',
  hl: '🤖 *Aapki taraf se Kaka*',
  mr: '🤖 *तुमच्या वतीने काका*',
}

/** The one line under the sample that says what the owner gets. */
function demoBenefit(biz: BizId | null): L {
  if (biz === 'medical') {
    return {
      en: 'Kaka only notes the enquiry and never suggests a medicine. You check stock and confirm.',
      hi: 'काका सिर्फ़ पूछताछ नोट करता है, कभी दवा नहीं सुझाता। स्टॉक आप देखकर कन्फ़र्म करते हैं।',
      hl: 'Kaka sirf enquiry note karta hai, kabhi dawai nahi sujhata. Stock aap check karke confirm karte hain.',
      mr: 'काका फक्त चौकशी नोंदवतो, कधीही औषध सुचवत नाही. स्टॉक तुम्ही पाहून कन्फर्म करता.',
    }
  }
  if (biz === 'clinic') {
    return {
      en: 'Kaka only fixes the time and never gives medical advice. Your clinic confirms.',
      hi: 'काका सिर्फ़ समय तय करता है, कोई मेडिकल सलाह नहीं देता। कन्फ़र्म आपका क्लिनिक करता है।',
      hl: 'Kaka sirf time fix karta hai, koi medical salah nahi deta. Confirm aapka clinic karta hai.',
      mr: 'काका फक्त वेळ ठरवतो, कोणताही वैद्यकीय सल्ला देत नाही. कन्फर्म तुमचं क्लिनिक करतं.',
    }
  }
  return {
    en: 'Kaka answers like this in seconds, even at 10 pm, and the chat waits in your follow-up list.',
    hi: 'काका ऐसे तुरंत जवाब देता है, रात 10 बजे भी, और चैट आपकी फॉलो-अप लिस्ट में रहती है।',
    hl: 'Kaka aise turant jawab deta hai, raat 10 baje bhi, aur chat aapki follow-up list mein rehti hai.',
    mr: 'काका असं लगेच उत्तर देतो, रात्री 10 वाजतासुद्धा, आणि चॅट तुमच्या फॉलो-अप यादीत राहते.',
  }
}

/** Two short bubbles (customer, Kaka) and one benefit line, matched to the owner's shop type. */
/**
 * Which sample chat fits the owner's shop. Shop types that are not on the
 * list (typed in their own words) get a sample for the common ones, and
 * otherwise one that names their shop, so nobody sees a plain "what are
 * your timings" example.
 */
export type DemoKey = BizId | 'coaching' | 'gym' | 'jewellery' | 'tailor' | 'named'

const EXTRA_DEMO_WORDS: Array<[Exclude<DemoKey, BizId | 'named'>, RegExp]> = [
  ['coaching', /coach|tuition|tution|class(es)?\b|academy|institute|school|teach|कोचिंग|ट्यूशन|क्लास|अकादमी|शिकवणी/iu],
  ['gym', /\bgym|fitness|yoga|zumba|dance|जिम|योग|फिटनेस/iu],
  ['jewellery', /jewel|jewell?ery|gold|sonar|silver|ज्वेलर|ज्वेलरी|सोनार|सराफ/iu],
  ['tailor', /tailor|darzi|stitch|silai|boutique stitching|टेलर|दर्जी|सिलाई|शिंपी/iu],
]

export function demoKey(biz: BizId | null, bizText: string | null = null): DemoKey {
  if (biz && biz !== 'other') return biz
  const t = bizText?.trim() ?? ''
  const extra = EXTRA_DEMO_WORDS.find(([, re]) => re.test(t))?.[0]
  if (extra) return extra
  return t ? 'named' : 'other'
}

export function demoMessages(biz: BizId | null, bizText: string | null = null): { customer: L; reply: L; benefit: L } {
  const key = demoKey(biz, bizText)
  const chat =
    key === 'named' ? namedDemo(bizText ?? '') : key in EXTRA_DEMO_CHATS ? EXTRA_DEMO_CHATS[key as keyof typeof EXTRA_DEMO_CHATS] : DEMO_CHATS[key as BizId]
  const join = (head: L, body: L): L => ({
    en: `${head.en}\n${body.en}`,
    hi: `${head.hi}\n${body.hi}`,
    hl: `${head.hl}\n${body.hl}`,
    mr: `${head.mr}\n${body.mr}`,
  })
  return { customer: join(DEMO_FROM_CUSTOMER, chat.customer), reply: join(DEMO_FROM_KAKA, chat.reply), benefit: demoBenefit(biz) }
}

/** A Text3 line in the chat language; Hinglish uses the English line. */
const pick = (t: Text3, lang: KakaLang): string => (lang === 'hi' || lang === 'mr' ? t[lang] : t.en)

function planLines(k: KakaKnowledge, lang: KakaLang): string {
  const per = { en: ['a month', 'a year', 'or'], hi: ['महीना', 'साल', 'या'], hl: ['mahina', 'saal', 'ya'], mr: ['महिना', 'वर्ष', 'किंवा'] }[lang]
  const trial = { en: '15 days free trial, no card', hi: '15 दिन फ़्री ट्रायल, कार्ड नहीं', hl: '15 din free trial, card nahi', mr: '15 दिवस मोफत ट्रायल, कार्ड नाही' }[lang]
  return k.pricing.plans
    .map((p) => {
      if (p.monthlyInr === 0) return `• *${p.name}*: ${formatInr(0)}, ${trial}`
      // "+ GST" only once GST is really charged (FolloUp's GSTIN is set).
      const gst = k.pricing.gstChargedNow ? ' + GST' : ''
      const yearly = p.yearlyInr != null ? `, ${per[2]} ${formatInr(p.yearlyInr)}${gst} / ${per[1]}` : ''
      return `• *${p.name}*: ${formatInr(p.monthlyInr)}${gst} / ${per[0]}${yearly}`
    })
    .join('\n')
}

/** Only when a yearly discount really exists in the price file. Today there is none. */
function monthsFreeLine(k: KakaKnowledge, lang: KakaLang): string | null {
  const months = k.pricing.plans.map(yearlyMonthsFree).filter((m): m is number => m != null)
  if (months.length === 0 || months.some((m) => m !== months[0])) return null
  const m = months[0]
  return {
    en: `Yearly plans give you ${m} months free.`,
    hi: `सालाना प्लान में ${m} महीने फ़्री।`,
    hl: `Saalana plan mein ${m} mahine free.`,
    mr: `वार्षिक प्लॅनमध्ये ${m} महिने मोफत.`,
  }[lang]
}

export function referralLine(k: KakaKnowledge, lang: KakaLang): string {
  const a = formatInr(k.referral.perShopInr)
  const b = formatInr(k.referral.perShopYearlyMaxInr)
  return {
    en: `🎁 Refer another shop: you get ${a} flat when that shop makes its first paid monthly payment, and up to ${b} if it pays yearly upfront.`,
    hi: `🎁 दूसरी दुकान को जोड़िए: वो दुकान पहला मंथली पेमेंट करे तो आपको ${a} फ़्लैट, और सालाना पहले से दे तो ${b} तक।`,
    hl: `🎁 Doosri dukaan ko refer kijiye: wo dukaan pehla monthly payment kare to aapko ${a} flat, aur saalana pehle se de to ${b} tak.`,
    mr: `🎁 दुसऱ्या दुकानाला रेफर करा: त्या दुकानाने पहिलं मासिक पेमेंट केलं की तुम्हाला ${a} फ्लॅट, आणि वार्षिक आधी भरलं तर ${b} पर्यंत.`,
  }[lang]
}

/** Said with every price while FolloUp's GSTIN is not set (checkout charges no GST then). */
export const GST_NOT_CHARGED_LINE: L = {
  en: 'No GST is charged for now. If that changes, we\'ll tell you before your next payment. No setup fee. Cancel anytime.',
  hi: 'अभी कोई GST नहीं लिया जाता। अगर यह बदला, तो अगली पेमेंट से पहले हम आपको बताएँगे। कोई सेटअप फ़ीस नहीं। कभी भी बंद करें।',
  hl: 'Abhi koi GST nahi liya jaata. Agar ye badla, to agli payment se pehle hum aapko batayenge. Koi setup fee nahi. Kabhi bhi band karein.',
  mr: 'सध्या कोणताही GST आकारला जात नाही. यात बदल झाला, तर पुढच्या पेमेंटपूर्वी आम्ही तुम्हाला कळवू. सेटअप फी नाही. कधीही बंद करा.',
}

/** Plans heading while GST is not charged. */
export const GST_NOT_CHARGED_HEAD: L = {
  en: 'FolloUp plans (GST not charged currently):',
  hi: 'FolloUp के प्लान (अभी GST नहीं लिया जाता):',
  hl: 'FolloUp ke plans (abhi GST nahi liya jaata):',
  mr: 'FolloUp चे प्लॅन (सध्या GST आकारला जात नाही):',
}

/** What each plan includes that works today, then GST and message charges. */
function knownLines(k: KakaKnowledge, lang: KakaLang): string[] {
  const out: string[] = []
  for (const p of k.pricing.plans) {
    if (p.includes.length) out.push(`*${p.name}*: ${p.includes.map((t) => pick(t, lang)).join(', ')}`)
  }
  out.push(
    (k.pricing.gstChargedNow
      ? {
          en: 'Prices are plus GST. GST is extra and shown before you pay. No setup fee. Cancel anytime.',
          hi: 'दाम + GST हैं। GST अलग से, पेमेंट से पहले दिखता है। कोई सेटअप फ़ीस नहीं। कभी भी बंद करें।',
          hl: 'Daam + GST hain. GST alag se, payment se pehle dikhta hai. Koi setup fee nahi. Kabhi bhi band karein.',
          mr: 'किमती + GST आहेत. GST वेगळा, पेमेंटपूर्वी दिसतो. सेटअप फी नाही. कधीही बंद करा.',
        }
      : GST_NOT_CHARGED_LINE)[lang],
    {
      en: 'No per-chat charge from FolloUp. Meta\'s template or marketing charges, if any, are extra at actual cost.',
      hi: 'FolloUp का कोई प्रति-चैट चार्ज नहीं। Meta के टेम्पलेट या मार्केटिंग चार्ज, अगर लगें, तो असली क़ीमत पर अलग से।',
      hl: 'FolloUp ka koi per-chat charge nahi. Meta ke template ya marketing charge, agar lage, to asli cost par alag se.',
      mr: 'FolloUp चा प्रति-चॅट चार्ज नाही. Meta चे टेम्पलेट किंवा मार्केटिंग चार्ज, लागल्यास, प्रत्यक्ष खर्चावर वेगळे.',
    }[lang],
  )
  return out
}

/** Features on the owner's list that are not live yet: Kaka confirms these, and only these. */
function confirmLine(k: KakaKnowledge, lang: KakaLang): string | null {
  const seen = new Set<string>()
  const items: string[] = []
  for (const p of k.pricing.plans) {
    for (const t of p.notLiveYet) {
      const line = pick(t, lang)
      if (!seen.has(t.en)) {
        seen.add(t.en)
        items.push(line)
      }
    }
  }
  if (items.length === 0) return null
  const list = items.join(', ')
  return {
    en: `Not ready yet, so I won't promise them: ${list}. I'll confirm with the team.`,
    hi: `ये अभी तैयार नहीं हैं, इसलिए मैं वादा नहीं करूँगा: ${list}। मैं टीम से कन्फ़र्म करूँगा।`,
    hl: `Ye abhi ready nahi hain, isliye main promise nahi karunga: ${list}. Main team se confirm karunga.`,
    mr: `हे अजून तयार नाहीत, म्हणून मी वचन देणार नाही: ${list}. मी टीमकडून कन्फर्म करतो.`,
  }[lang]
}

export function offerMessage(k: KakaKnowledge, lang: KakaLang): string {
  const head = (k.pricing.gstChargedNow
    ? { en: 'FolloUp plans:', hi: 'FolloUp के प्लान:', hl: 'FolloUp ke plans:', mr: 'FolloUp चे प्लॅन:' }
    : GST_NOT_CHARGED_HEAD)[lang]
  const offers = k.offers.map((o) => `• ${o.fact}`).join('\n')
  return [head, planLines(k, lang), monthsFreeLine(k, lang), ...knownLines(k, lang), offers || null, '', referralLine(k, lang), '', confirmLine(k, lang)]
    .filter((x) => x != null)
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/**
 * The short price answer: one recommendation first. The full comparison
 * comes only when the owner taps "See all plans" (offerMessage).
 */
export function shortPricing(k: KakaKnowledge, lang: KakaLang): string {
  const plan = k.pricing.plans.find((p) => p.id === 'dukaan') ?? k.pricing.plans.find((p) => p.monthlyInr > 0)
  if (!plan) return offerMessage(k, lang)
  const price = formatInr(plan.monthlyInr)
  const days = TRIAL_DAYS
  const gst = k.pricing.gstChargedNow
    ? { en: 'Price is plus GST', hi: 'दाम + GST', hl: 'Daam + GST', mr: 'किंमत + GST' }
    : { en: 'GST not charged currently', hi: 'अभी GST नहीं लिया जाता', hl: 'Abhi GST nahi liya jaata', mr: 'सध्या GST आकारला जात नाही' }
  return {
    en: `My suggestion: the *${plan.name}* plan, ${price} a month.\n• ${days} days free, no card needed\n• ${gst.en}\n• No per-chat charge from FolloUp`,
    hi: `मेरी सलाह: *${plan.name}* प्लान, ${price} महीना।\n• ${days} दिन फ़्री, कार्ड नहीं चाहिए\n• ${gst.hi}\n• FolloUp का कोई प्रति-चैट चार्ज नहीं`,
    hl: `Mera suggestion: *${plan.name}* plan, ${price} mahina.\n• ${days} din free, card nahi chahiye\n• ${gst.hl}\n• FolloUp ka koi per-chat charge nahi`,
    mr: `माझा सल्ला: *${plan.name}* प्लॅन, ${price} महिना.\n• ${days} दिवस मोफत, कार्ड लागत नाही\n• ${gst.mr}\n• FolloUp चा प्रति-चॅट चार्ज नाही`,
  }[lang]
}

export function faqAnswer(id: Exclude<FaqId, 'human'>, k: KakaKnowledge, lang: KakaLang): string {
  switch (id) {
    case 'pricing':
      return offerMessage(k, lang)
    case 'referral': {
      const payout = k.referral.payout
      const tail = payout
        ? payout
        : {
            en: 'How and when the reward is paid, I\'ll confirm with the team.',
            hi: 'इनाम कैसे और कब मिलता है, ये मैं टीम से कन्फ़र्म करके बताऊँगा।',
            hl: 'Inaam kaise aur kab milta hai, ye main team se confirm karke bataunga.',
            mr: 'बक्षीस कसं आणि केव्हा मिळतं, हे मी टीमकडून कन्फर्म करून सांगतो.',
          }[lang]
      return `${referralLine(k, lang)}\n\n${tail}`
    }
    case 'about':
      return {
        en: 'FolloUp is one WhatsApp inbox for your shop:\n• AI replies to customers in Hindi, Marathi, English or Hinglish, even at night\n• Voice notes and photos are turned into text\n• Follow-up list so no enquiry or quote is forgotten\n• UPI payment links and a list of who still owes\n• GST invoices and quotes from your own price list\nWhen the AI is not sure, it hands the chat to you.',
        hi: 'FolloUp आपकी दुकान के लिए एक WhatsApp इनबॉक्स है:\n• AI ग्राहकों को हिंदी, मराठी, अंग्रेज़ी या हिंग्लिश में जवाब देता है, रात में भी\n• वॉइस नोट और फ़ोटो टेक्स्ट में बदल जाते हैं\n• फॉलो-अप लिस्ट, ताकि कोई पूछताछ या कोटेशन न छूटे\n• UPI पेमेंट लिंक और किसका पैसा बाकी है उसकी लिस्ट\n• आपकी अपनी रेट लिस्ट से GST बिल और कोटेशन\nजब AI को पक्का न पता हो, तो चैट आपको सौंप देता है।',
        hl: 'FolloUp aapki dukaan ke liye ek WhatsApp inbox hai:\n• AI customers ko Hindi, Marathi, English ya Hinglish mein jawab deta hai, raat mein bhi\n• Voice note aur photo text mein badal jaate hain\n• Follow-up list, taaki koi enquiry ya quotation na chhoote\n• UPI payment link aur kiska paisa baaki hai uski list\n• Aapki apni rate list se GST bill aur quotation\nJab AI ko pakka na pata ho, to chat aapko saunp deta hai.',
        mr: 'FolloUp म्हणजे तुमच्या दुकानासाठी एक WhatsApp इनबॉक्स:\n• AI ग्राहकांना मराठी, हिंदी, इंग्रजी किंवा हिंग्लिशमध्ये उत्तर देतो, रात्रीसुद्धा\n• व्हॉइस नोट आणि फोटो मजकुरात बदलतात\n• फॉलो-अप यादी, म्हणजे कोणतीही चौकशी किंवा कोटेशन सुटत नाही\n• UPI पेमेंट लिंक आणि कोणाचे पैसे बाकी आहेत त्याची यादी\n• तुमच्या स्वतःच्या दरपत्रकावरून GST बिल आणि कोटेशन\nAI ला खात्री नसेल तेव्हा चॅट तुमच्याकडे देतो.',
      }[lang]
    case 'safety':
      return {
        en: 'FolloUp uses Meta\'s official WhatsApp Business Cloud API, not any unofficial tool or QR web login.\n\nNumbers get blocked mostly for spam: messaging people who never agreed, or many people reporting you. FolloUp respects STOP replies on its own, adds a STOP line to marketing messages, keeps a gap between broadcasts and warns you if your number\'s quality drops.\n\nNo one can promise a number stays safe forever, but following these rules keeps the risk low.',
        hi: 'FolloUp, Meta का ऑफ़िशियल WhatsApp Business Cloud API इस्तेमाल करता है, कोई जुगाड़ वाला टूल या QR वेब लॉगिन नहीं।\n\nनंबर ज़्यादातर स्पैम की वजह से ब्लॉक होते हैं: बिना पूछे मैसेज भेजना, या बहुत लोग रिपोर्ट कर दें। FolloUp खुद STOP का पालन करता है, मार्केटिंग मैसेज में STOP लाइन जोड़ता है, ब्रॉडकास्ट के बीच गैप रखता है और नंबर की क्वालिटी गिरे तो चेतावनी देता है।\n\nकोई ये वादा नहीं कर सकता कि नंबर कभी ब्लॉक नहीं होगा, पर इन नियमों से खतरा कम रहता है।',
        hl: 'FolloUp Meta ka official WhatsApp Business Cloud API use karta hai, koi jugaad wala tool ya QR web login nahi.\n\nNumber zyadatar spam ki wajah se block hote hain: bina pooche message bhejna, ya bahut log report kar dein. FolloUp khud STOP ka paalan karta hai, marketing message mein STOP line jodta hai, broadcast ke beech gap rakhta hai aur number ki quality gire to warning deta hai.\n\nKoi ye vaada nahi kar sakta ki number kabhi block nahi hoga, par in rules se khatra kam rehta hai.',
        mr: 'FolloUp, Meta चा अधिकृत WhatsApp Business Cloud API वापरतं, कोणतंही जुगाडाचं टूल किंवा QR वेब लॉगिन नाही.\n\nनंबर बहुतेक स्पॅममुळे ब्लॉक होतात: न विचारता मेसेज पाठवणं, किंवा खूप लोकांनी रिपोर्ट करणं. FolloUp स्वतःहून STOP पाळतं, मार्केटिंग मेसेजमध्ये STOP ओळ जोडतं, ब्रॉडकास्टमध्ये अंतर ठेवतं आणि नंबरची क्वालिटी घसरली तर सूचना देतं.\n\nनंबर कधीच ब्लॉक होणार नाही असं कोणीच सांगू शकत नाही, पण हे नियम पाळले तर धोका कमी राहतो.',
      }[lang]
    case 'payments':
      return {
        en: 'Payments in FolloUp:\n• Send a UPI payment link right in the chat\n• See a list of who still owes you, and mark paid\n• If a customer writes "paid" or sends a screenshot, it\'s flagged for you to check. It is never marked paid on its own.',
        hi: 'FolloUp में पेमेंट:\n• चैट में ही UPI पेमेंट लिंक भेजिए\n• किसका पैसा बाकी है, उसकी लिस्ट देखिए और "पेमेंट मिला" मार्क कीजिए\n• ग्राहक "पेमेंट कर दिया" लिखे या स्क्रीनशॉट भेजे, तो आपको चेक करने के लिए दिखता है। अपने आप पेमेंट मिला मार्क नहीं होता।',
        hl: 'FolloUp mein payment:\n• Chat mein hi UPI payment link bhejiye\n• Kiska paisa baaki hai, uski list dekhiye aur "paid" mark kijiye\n• Customer "payment kar diya" likhe ya screenshot bheje, to aapko check karne ke liye dikhta hai. Apne aap paid mark nahi hota.',
        mr: 'FolloUp मध्ये पेमेंट:\n• चॅटमध्येच UPI पेमेंट लिंक पाठवा\n• कोणाचे पैसे बाकी आहेत त्याची यादी पाहा आणि "पेमेंट मिळालं" मार्क करा\n• ग्राहकाने "पेमेंट केलं" लिहिलं किंवा स्क्रीनशॉट पाठवला तर तुम्हाला तपासण्यासाठी दिसतं. आपोआप पेमेंट मिळालं असं मार्क होत नाही.',
      }[lang]
    case 'followups':
      return {
        en: 'Follow-ups in FolloUp:\n• Every enquiry and quote can get a follow-up date\n• Each morning, "Start My Day" shows who to call or message today\n• If a customer says "not now, next month", the follow-up moves to that time',
        hi: 'FolloUp में फॉलो-अप:\n• हर पूछताछ और कोटेशन पर फॉलो-अप की तारीख लगती है\n• हर सुबह "Start My Day" बताता है आज किसे फ़ोन या मैसेज करना है\n• ग्राहक कहे "अभी नहीं, अगले महीने", तो फॉलो-अप उसी समय पर चला जाता है',
        hl: 'FolloUp mein follow-up:\n• Har enquiry aur quotation par follow-up ki date lagti hai\n• Har subah "Start My Day" batata hai aaj kise call ya message karna hai\n• Customer kahe "abhi nahi, agle mahine", to follow-up usi time par chala jaata hai',
        mr: 'FolloUp मध्ये फॉलो-अप:\n• प्रत्येक चौकशी आणि कोटेशनला फॉलो-अपची तारीख लागते\n• रोज सकाळी "Start My Day" सांगतं आज कोणाला फोन किंवा मेसेज करायचा\n• ग्राहक म्हणाला "आत्ता नको, पुढच्या महिन्यात", तर फॉलो-अप त्या वेळेवर जातो',
      }[lang]
    case 'catalogue':
      return {
        en: 'Add your products or services with prices once. The AI then answers "how much is this?" from your real prices, and bills and quotes are made from the same list. If something isn\'t on the list, it asks you instead of guessing.',
        hi: 'अपने प्रोडक्ट या सर्विस दाम के साथ एक बार डाल दीजिए। फिर AI "ये कितने का है?" का जवाब आपके असली दाम से देता है, और बिल व कोटेशन भी उसी लिस्ट से बनते हैं। जो चीज़ लिस्ट में नहीं, उसके लिए अंदाज़ा नहीं लगाता, आपसे पूछता है।',
        hl: 'Apne products ya services daam ke saath ek baar daal dijiye. Phir AI "ye kitne ka hai?" ka jawab aapke asli daam se deta hai, aur bill va quotation bhi usi list se bante hain. Jo cheez list mein nahi, uske liye andaaza nahi lagata, aapse poochta hai.',
        mr: 'तुमचे प्रॉडक्ट किंवा सेवा किमतीसह एकदा टाका. मग AI "हे किती रुपयांचं?" याचं उत्तर तुमच्या खऱ्या किमतीवरून देतो, आणि बिल व कोटेशनसुद्धा त्याच यादीतून बनतात. यादीत नसलेल्या गोष्टीचा अंदाज लावत नाही, तुम्हाला विचारतो.',
      }[lang]
    case 'broadcast':
      return {
        en: 'Broadcast rules:\n• Send offers only to customers who agreed to get them\n• Messages use templates that Meta approves first\n• Anyone who replies STOP is skipped automatically\n• FolloUp keeps a 24-hour gap between broadcasts to the same customer\n\nAlso, normal replies can be sent only within 24 hours of the customer\'s last message. After that, only approved templates.',
        hi: 'ब्रॉडकास्ट के नियम:\n• ऑफ़र सिर्फ़ उन ग्राहकों को भेजें जिन्होंने हाँ कहा है\n• मैसेज उन टेम्पलेट से जाते हैं जिन्हें Meta पहले मंज़ूर करता है\n• जो STOP लिखे, उसे अपने आप छोड़ दिया जाता है\n• एक ही ग्राहक को दो ब्रॉडकास्ट के बीच 24 घंटे का गैप रहता है\n\nसाथ ही, आम जवाब ग्राहक के आख़िरी मैसेज के 24 घंटे के अंदर ही जा सकते हैं। उसके बाद सिर्फ़ मंज़ूर टेम्पलेट।',
        hl: 'Broadcast ke rules:\n• Offer sirf un customers ko bhejein jinhone haan kaha hai\n• Message un templates se jaate hain jinhe Meta pehle approve karta hai\n• Jo STOP likhe, use apne aap chhod diya jaata hai\n• Ek hi customer ko do broadcast ke beech 24 ghante ka gap rehta hai\n\nSaath hi, normal reply customer ke aakhri message ke 24 ghante ke andar hi ja sakte hain. Uske baad sirf approved template.',
        mr: 'ब्रॉडकास्टचे नियम:\n• ऑफर फक्त ज्यांनी होकार दिला त्या ग्राहकांनाच पाठवा\n• मेसेज Meta ने आधी मंजूर केलेल्या टेम्पलेटमधून जातात\n• जो STOP लिहील त्याला आपोआप वगळलं जातं\n• एकाच ग्राहकाला दोन ब्रॉडकास्टमध्ये 24 तासांचं अंतर राहतं\n\nतसंच, साधी उत्तरं ग्राहकाच्या शेवटच्या मेसेजनंतर 24 तासांतच जाऊ शकतात. नंतर फक्त मंजूर टेम्पलेट.',
      }[lang]
    case 'onboarding': {
      const steps = {
        en: ['Your business type', 'Shop name, your name and city', 'WhatsApp number and language', 'Products or services (you can skip)', 'Payment reminder choice (you can skip)', 'Test message and go live'],
        hi: ['कारोबार का प्रकार', 'दुकान का नाम, आपका नाम और शहर', 'WhatsApp नंबर और भाषा', 'प्रोडक्ट या सर्विस (छोड़ सकते हैं)', 'पेमेंट रिमाइंडर की पसंद (छोड़ सकते हैं)', 'टेस्ट मैसेज और चालू'],
        hl: ['Business ka type', 'Dukaan ka naam, aapka naam aur shehar', 'WhatsApp number aur bhasha', 'Products ya services (skip kar sakte hain)', 'Payment reminder ki pasand (skip kar sakte hain)', 'Test message aur live'],
        mr: ['व्यवसायाचा प्रकार', 'दुकानाचं नाव, तुमचं नाव आणि शहर', 'WhatsApp नंबर आणि भाषा', 'प्रॉडक्ट किंवा सेवा (वगळू शकता)', 'पेमेंट रिमाइंडरची निवड (वगळू शकता)', 'टेस्ट मेसेज आणि सुरू'],
      }[lang]
      const head = {
        en: 'Setup is one step at a time on your phone:',
        hi: 'सेटअप फ़ोन पर एक-एक स्टेप में होता है:',
        hl: 'Setup phone par ek-ek step mein hota hai:',
        mr: 'सेटअप फोनवर एकेक स्टेपमध्ये होतो:',
      }[lang]
      const tail = {
        en: 'Your progress is saved, so you can stop and continue later. No documents are needed on day one.',
        hi: 'आपकी प्रगति सेव रहती है, बीच में रुककर बाद में आगे कर सकते हैं। पहले दिन कोई कागज़ात नहीं चाहिए।',
        hl: 'Aapki progress save rehti hai, beech mein rukkar baad mein aage kar sakte hain. Pehle din koi documents nahi chahiye.',
        mr: 'तुमची प्रगती सेव्ह राहते, मध्येच थांबून नंतर पुढे करू शकता. पहिल्या दिवशी कोणतीही कागदपत्रं लागत नाहीत.',
      }[lang]
      return `${head}\n${steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n${tail}`
    }
  }
}

export const FAQ_PROMPT: L = {
  en: 'What would you like to know? Pick a topic, or just type your question.',
  hi: 'आप क्या जानना चाहेंगे? कोई विषय चुनिए, या सीधे अपना सवाल लिखिए।',
  hl: 'Aap kya jaanna chahenge? Koi topic chuniye, ya seedhe apna sawaal likhiye.',
  mr: 'तुम्हाला काय जाणून घ्यायचं आहे? विषय निवडा, किंवा थेट प्रश्न लिहा.',
}

export const AFTER_ANSWER: L = {
  en: 'Anything else I can help with, ji?',
  hi: 'और कुछ पूछना है जी?',
  hl: 'Aur kuch poochna hai ji?',
  mr: 'अजून काही विचारायचं आहे जी?',
}

/** Under the full plan list. */
export const OFFER_NEXT: L = {
  en: 'Which plan feels right? You can start free today.',
  hi: 'कौन सा प्लान ठीक लग रहा है? आज ही फ़्री शुरू कर सकते हैं।',
  hl: 'Kaunsa plan theek lag raha hai? Aaj hi free shuru kar sakte hain.',
  mr: 'कोणता प्लॅन योग्य वाटतो? आजच मोफत सुरू करू शकता.',
}

/** First question once they choose to start (setup) or book a call. */
export const ASK_NAME: L = {
  en: 'Wonderful ji 🙏 Setup takes just 2 minutes. First, may I know your name?',
  hi: 'बहुत बढ़िया जी 🙏 सेटअप में बस 2 मिनट लगेंगे। पहले आपका शुभ नाम?',
  hl: 'Bahut badhiya ji 🙏 Setup mein bas 2 minute lagenge. Pehle aapka shubh naam?',
  mr: 'खूप छान जी 🙏 सेटअपला फक्त 2 मिनिटं लागतील. आधी तुमचं नाव सांगा?',
}

export const ASK_NAME_CALL: L = {
  en: 'Sure ji, our team will call you 🙏 First, may I know your name?',
  hi: 'ज़रूर जी, हमारी टीम आपको फ़ोन करेगी 🙏 पहले आपका शुभ नाम?',
  hl: 'Zaroor ji, hamari team aapko call karegi 🙏 Pehle aapka shubh naam?',
  mr: 'नक्की जी, आमची टीम तुम्हाला फोन करेल 🙏 आधी तुमचं नाव सांगा?',
}

/** After the name, when the shop type is not known yet. */
export function askBusinessByName(name: string): L {
  return {
    en: `Thank you, ${name} ji 🙏 What kind of shop do you run?`,
    hi: `धन्यवाद ${name} जी 🙏 आपकी दुकान किस चीज़ की है?`,
    hl: `Dhanyavaad ${name} ji 🙏 Aapki dukaan kis cheez ki hai?`,
    mr: `धन्यवाद ${name} जी 🙏 तुमचं दुकान कशाचं आहे?`,
  }
}

/** "a medical store in Nagpur" in each language, to say back before the consent question. */
const SHOP_IN: Record<BizId, (city: string) => L> = {
  kirana: (c) => ({ en: `a kirana store in ${c}`, hi: `${c} की किराना दुकान`, hl: `${c} ki kirana dukaan`, mr: `${c} मधलं किराणा दुकान` }),
  clothes: (c) => ({ en: `a clothes shop in ${c}`, hi: `${c} की कपड़ों की दुकान`, hl: `${c} ki kapdon ki dukaan`, mr: `${c} मधलं कपड्यांचं दुकान` }),
  mobile: (c) => ({ en: `a mobile shop in ${c}`, hi: `${c} की मोबाइल दुकान`, hl: `${c} ki mobile dukaan`, mr: `${c} मधलं मोबाईल दुकान` }),
  medical: (c) => ({ en: `a medical store in ${c}`, hi: `${c} की मेडिकल दुकान`, hl: `${c} ki medical dukaan`, mr: `${c} मधलं मेडिकल दुकान` }),
  hardware: (c) => ({ en: `a hardware shop in ${c}`, hi: `${c} की हार्डवेयर दुकान`, hl: `${c} ki hardware dukaan`, mr: `${c} मधलं हार्डवेअर दुकान` }),
  salon: (c) => ({ en: `a salon in ${c}`, hi: `${c} का सैलून`, hl: `${c} ka salon`, mr: `${c} मधलं सलून` }),
  clinic: (c) => ({ en: `a clinic in ${c}`, hi: `${c} का क्लिनिक`, hl: `${c} ka clinic`, mr: `${c} मधलं क्लिनिक` }),
  food: (c) => ({ en: `a food business in ${c}`, hi: `${c} का खाने का कारोबार`, hl: `${c} ka khaane ka business`, mr: `${c} मधला खाण्याचा व्यवसाय` }),
  wholesale: (c) => ({ en: `a wholesale business in ${c}`, hi: `${c} का होलसेल का काम`, hl: `${c} ka wholesale ka kaam`, mr: `${c} मधला होलसेल व्यवसाय` }),
  other: (c) => ({ en: `your business in ${c}`, hi: `${c} में आपका कारोबार`, hl: `${c} mein aapka business`, mr: `${c} मधला तुमचा व्यवसाय` }),
}

/** "Alwarya ji, Nagpur ki medical dukaan, samajh gaya 👍" */
export function reflectBack(name: string, city: string, biz: BizId | null, bizText: string | null): L {
  const shop =
    biz && biz !== 'other'
      ? SHOP_IN[biz](city)
      : bizText
        ? { en: `${bizText} in ${city}`, hi: `${city} में ${bizText}`, hl: `${city} mein ${bizText}`, mr: `${city} मध्ये ${bizText}` }
        : SHOP_IN.other(city)
  return {
    en: `${name} ji, ${shop.en}. Got it 👍`,
    hi: `${name} जी, ${shop.hi}, समझ गया 👍`,
    hl: `${name} ji, ${shop.hl}, samajh gaya 👍`,
    mr: `${name} जी, ${shop.mr}, समजलं 👍`,
  }
}

export const NAME_INVALID: L = {
  en: 'Just your name is enough, ji, like "Ramesh Patil" 🙏',
  hi: 'बस अपना नाम लिख दीजिए जी, जैसे "रमेश पाटील" 🙏',
  hl: 'Bas apna naam likh dijiye ji, jaise "Ramesh Patil" 🙏',
  mr: 'फक्त तुमचं नाव लिहा जी, जसं "रमेश पाटील" 🙏',
}

export function askCity(name: string): L {
  return {
    en: `Thank you, ${name} ji 🙏 Which city is your shop in?`,
    hi: `धन्यवाद ${name} जी 🙏 दुकान किस शहर में है?`,
    hl: `Dhanyavaad ${name} ji 🙏 Dukaan kis shehar mein hai?`,
    mr: `धन्यवाद ${name} जी 🙏 दुकान कोणत्या शहरात आहे?`,
  }
}

export const CITY_INVALID: L = {
  en: 'Just the city name is enough, ji, like "Nagpur" 🙏',
  hi: 'बस शहर का नाम लिख दीजिए जी, जैसे "नागपुर" 🙏',
  hl: 'Bas shehar ka naam likh dijiye ji, jaise "Nagpur" 🙏',
  mr: 'फक्त शहराचं नाव लिहा जी, जसं "नागपूर" 🙏',
}

export const ASK_CONSENT: L = {
  en: 'May our team message or call you on this number to help with FolloUp? You can type STOP anytime.',
  hi: 'क्या हमारी टीम FolloUp में मदद के लिए इस नंबर पर मैसेज या फ़ोन कर सकती है? कभी भी STOP लिखकर बंद कर सकते हैं।',
  hl: 'Kya hamari team FolloUp mein madad ke liye is number par message ya call kar sakti hai? Kabhi bhi STOP likhkar band kar sakte hain.',
  mr: 'आमची टीम FolloUp मध्ये मदतीसाठी या नंबरवर मेसेज किंवा फोन करू शकते का? केव्हाही STOP लिहून बंद करू शकता.',
}

export const CONSENT_UNCLEAR: L = {
  en: 'Just a yes or no is fine, ji 🙏',
  hi: 'बस हाँ या नहीं बता दीजिए जी 🙏',
  hl: 'Bas haan ya nahi bata dijiye ji 🙏',
  mr: 'फक्त हो किंवा नाही सांगा जी 🙏',
}

export const ASK_CALL_SLOT: L = {
  en: 'What time of day suits you for the call, ji?',
  hi: 'कॉल के लिए कौन सा समय ठीक रहेगा जी?',
  hl: 'Call ke liye kaunsa time theek rahega ji?',
  mr: 'कॉलसाठी कोणती वेळ सोयीची जी?',
}

export function leadDoneOnboarding(name: string, url: string): L {
  return {
    en: `Here's your setup link, ${name} ji. It takes about 2 minutes:\n${url}\n\nIf you get stuck anywhere, just write to me here 🙏`,
    hi: `अब मैं सेटअप का लिंक भेजता हूँ ${name} जी, 2 मिनट लगेंगे:\n${url}\n\nकहीं अटकें तो यहीं लिख दीजिए 🙏`,
    hl: `Ab main setup ka link bhejta hoon ${name} ji, 2 minute lagenge:\n${url}\n\nKahin atkein to yahin likh dijiye 🙏`,
    mr: `आता सेटअपची लिंक पाठवतो ${name} जी, 2 मिनिटं लागतील:\n${url}\n\nकुठे अडकलात तर इथेच लिहा 🙏`,
  }
}

export function leadDoneCall(name: string, slot: string): L {
  return {
    en: `Done, ${name} ji 🙏 Our team will call you in the ${slot.toLowerCase()}. Ask me anything here meanwhile.`,
    hi: `हो गया ${name} जी 🙏 हमारी टीम आपको ${slot} फ़ोन करेगी। तब तक कुछ भी पूछना हो तो यहीं पूछिए।`,
    hl: `Ho gaya ${name} ji 🙏 Hamari team aapko ${slot} call karegi. Tab tak kuch bhi poochna ho to yahin poochiye.`,
    mr: `झालं, ${name} जी 🙏 आमची टीम तुम्हाला ${slot} फोन करेल. तोपर्यंत तुम्ही इथे मला प्रश्न विचारू शकता.`,
  }
}

export function leadNoConsent(intent: 'onboarding' | 'call', url: string): L {
  if (intent === 'onboarding') {
    return {
      en: `No problem, we won't follow up 🙏 You can still start on your own here:\n${url}`,
      hi: `कोई बात नहीं, हम फॉलो-अप नहीं करेंगे 🙏 आप खुद यहाँ से शुरू कर सकते हैं:\n${url}`,
      hl: `Koi baat nahi, hum follow-up nahi karenge 🙏 Aap khud yahan se shuru kar sakte hain:\n${url}`,
      mr: `काही हरकत नाही, आम्ही फॉलो-अप करणार नाही 🙏 तुम्ही स्वतः इथून सुरू करू शकता:\n${url}`,
    }
  }
  return {
    en: "No problem, we won't call 🙏 You can keep asking me here anytime.",
    hi: 'कोई बात नहीं, हम फ़ोन नहीं करेंगे 🙏 आप कभी भी यहाँ मुझसे पूछ सकते हैं।',
    hl: 'Koi baat nahi, hum call nahi karenge 🙏 Aap kabhi bhi yahan mujhse pooch sakte hain.',
    mr: 'काही हरकत नाही, आम्ही फोन करणार नाही 🙏 तुम्ही केव्हाही इथे मला विचारू शकता.',
  }
}

export function handoffMessage(k: KakaKnowledge): L {
  // Hours come from the price file; with none set, the team replies "soon".
  const h = (lang: 'en' | 'hi' | 'mr') => (k.handoff.replyHours ? SUPPORT.humanHours[lang] : null)
  const sun = { en: 'Sunday: next working day', hi: 'रविवार: अगले कामकाजी दिन', hl: 'Sunday: agle working day', mr: 'रविवार: पुढच्या कामाच्या दिवशी' }
  return {
    en: `I've told the team 🙏 A person will reply here ${h('en') ? `(${h('en')}; ${sun.en})` : 'soon'}. To talk to me again, type menu.`,
    hi: `मैंने टीम को बता दिया है 🙏 कोई व्यक्ति यहीं जवाब देगा${h('hi') ? ` (${h('hi')}; ${sun.hi})` : ', जल्द ही'}। मुझसे फिर बात करने के लिए menu लिखिए।`,
    hl: `Maine team ko bata diya hai 🙏 Koi insaan yahin reply karega${h('en') ? ` (Monday se Saturday, 10 AM se 7 PM IST; ${sun.hl})` : ', jaldi hi'}. Mujhse phir baat karne ke liye menu likhiye.`,
    mr: `मी टीमला कळवलं आहे 🙏 कोणीतरी इथेच उत्तर देईल${h('mr') ? ` (${h('mr')}; ${sun.mr})` : ', लवकरच'}. माझ्याशी पुन्हा बोलण्यासाठी menu लिहा.`,
  }
}

/** Sent at most once per 30 minutes while a person has the chat, so "ok?" or "how long?" is never left unanswered. */
export const HUMAN_HOLDING: L = {
  en: 'Your message is with the team 🙏 They will reply here. To talk to me meanwhile, type menu.',
  hi: 'आपका मैसेज टीम तक पहुँच गया है 🙏 वे यहीं जवाब देंगे। तब तक मुझसे बात करनी हो तो menu लिखिए।',
  hl: 'Aapka message team tak pahunch gaya hai 🙏 Wo yahin reply karenge. Tab tak mujhse baat karni ho to menu likhiye.',
  mr: 'तुमचा मेसेज टीमपर्यंत पोहोचला आहे 🙏 ते इथेच उत्तर देतील. तोपर्यंत माझ्याशी बोलायचं असेल तर menu लिहा.',
}

export const STOPPED: L = {
  en: "Okay, I won't send any more messages. If you change your mind, type START.",
  hi: 'ठीक है, अब मैं कोई मैसेज नहीं भेजूँगा। मन बदले तो START लिखिए।',
  hl: 'Theek hai, ab main koi message nahi bhejunga. Mann badle to START likhiye.',
  mr: 'ठीक आहे, आता मी कोणताही मेसेज पाठवणार नाही. विचार बदलला तर START लिहा.',
}

export const RESTARTED: L = {
  en: 'Welcome back 🙏',
  hi: 'फिर से स्वागत है 🙏',
  hl: 'Phir se swagat hai 🙏',
  mr: 'पुन्हा स्वागत आहे 🙏',
}

export const STALE_BUTTON: L = {
  en: 'No worries ji 🙏 Here is where we were:',
  hi: 'कोई बात नहीं जी 🙏 हम यहाँ थे:',
  hl: 'Koi baat nahi ji 🙏 Hum yahan the:',
  mr: 'काही हरकत नाही जी 🙏 आपण इथे होतो:',
}

export const TIMEOUT_RESUME: L = {
  en: 'Welcome back 🙏 Shall we continue where we left off?',
  hi: 'फिर से स्वागत है सेठ जी 🙏 जहाँ छोड़ा था, वहीं से आगे बढ़ें?',
  hl: 'Phir se swagat hai Seth ji 🙏 Jahan chhoda tha, wahin se aage badhein?',
  mr: 'पुन्हा स्वागत शेठजी 🙏 जिथे थांबलो होतो, तिथून पुढे जाऊया?',
}

export const UNSURE: L = {
  en: "I'm not fully sure about this, and I don't want to guess. I'll confirm with the team. Shall I connect you to a person?",
  hi: 'इस बारे में मुझे पक्का नहीं पता, और मैं अंदाज़ा नहीं लगाना चाहता। मैं टीम से कन्फ़र्म करवा दूँगा। क्या आपको किसी व्यक्ति से जोड़ दूँ?',
  hl: 'Is baare mein mujhe pakka nahi pata, aur main andaaza nahi lagana chahta. Main team se confirm karwa dunga. Kya aapko kisi insaan se jod doon?',
  mr: 'याबद्दल मला खात्री नाही, आणि मला अंदाज लावायचा नाही. मी टीमकडून कन्फर्म करून घेतो. तुम्हाला कोणाशी जोडून देऊ का?',
}

export const SENSITIVE: L = {
  en: "For tax or legal matters, please ask your CA or a lawyer. I shouldn't advise on that. I'm happy to help with any FolloUp question.",
  hi: 'टैक्स या कानूनी बातों के लिए कृपया अपने CA या वकील से पूछिए, इस पर सलाह देना मेरा काम नहीं। FolloUp के किसी भी सवाल में मदद कर सकता हूँ।',
  hl: 'Tax ya legal baaton ke liye please apne CA ya vakil se poochiye, is par salaah dena mera kaam nahi. FolloUp ke kisi bhi sawaal mein madad kar sakta hoon.',
  mr: 'कर किंवा कायदेशीर बाबींसाठी कृपया तुमच्या CA किंवा वकिलांना विचारा, यावर सल्ला देणं माझं काम नाही. FolloUp च्या कोणत्याही प्रश्नात मदत करू शकतो.',
}

/** When the owner seems stuck: the one place the "menu / person" hint is shown. */
export const TAP_PLEASE: L = {
  en: 'No problem ji 🙏 Pick an option below, or just type your question.\nType *menu* to start over, or *human* to talk to a person.',
  hi: 'कोई बात नहीं जी 🙏 नीचे से चुनिए, या सीधे अपना सवाल लिखिए।\nशुरू से करना हो तो *menu* लिखिए, टीम से बात के लिए *इंसान*।',
  hl: 'Koi baat nahi ji 🙏 Neeche se chuniye, ya seedha apna sawaal likhiye.\nShuru se karna ho to *menu* likhiye, team se baat ke liye *insaan*.',
  mr: 'काही हरकत नाही जी 🙏 खालून निवडा, किंवा थेट प्रश्न लिहा.\nपुन्हा सुरुवात करायची तर *menu* लिहा, टीमशी बोलायला *माणूस*.',
}

export const TOO_MANY: L = {
  en: "We've talked a lot today 🙏 I've asked the team to take it from here; they'll reply in this chat.",
  hi: 'आज हमारी काफ़ी बात हो गई 🙏 मैंने टीम से कहा है कि आगे वे संभालें, वे इसी चैट में जवाब देंगे।',
  hl: 'Aaj hamari kaafi baat ho gayi 🙏 Maine team se kaha hai ki aage wo sambhalein, wo isi chat mein reply karenge.',
  mr: 'आज आपलं खूप बोलणं झालं 🙏 मी टीमला पुढे बघायला सांगितलं आहे, ते याच चॅटमध्ये उत्तर देतील.',
}

// ---------- test-chat fixes (Dec 2026): reset, answers mid-way, no repeats ----------

/** "lets start new chat": everything is cleared and Kaka starts over. */
export const NEW_CHAT: L = {
  en: "Sure ji, let's start fresh 🙏\nWhich language shall we talk in?",
  hi: 'ठीक है जी, नए सिरे से शुरू करते हैं 🙏\nकिस भाषा में बात करें?',
  hl: 'Theek hai ji, naye sire se shuru karte hain 🙏\nKis bhasha mein baat karein?',
  mr: 'ठीक आहे जी, नव्याने सुरू करूया 🙏\nकोणत्या भाषेत बोलूया?',
}

/** After answering a question asked mid-way, Kaka asks the same thing again in new words. */
export const REASK_NAME: L = {
  en: 'Now, may I know your name?',
  hi: 'अब आपका शुभ नाम बताइए?',
  hl: 'Ab aapka shubh naam bata dijiye?',
  mr: 'आता तुमचं नाव सांगाल?',
}

export function reaskCity(name: string): L {
  const n = name ? ` ${name} ji` : ' ji'
  return {
    en: `Now${n}, which city is your shop in?`,
    hi: `अब बताइए${name ? ` ${name} जी` : ' जी'}, दुकान किस शहर में है?`,
    hl: `Ab bataiye${n}, dukaan kis shehar mein hai?`,
    mr: `आता सांगा${name ? ` ${name} जी` : ' जी'}, दुकान कोणत्या शहरात आहे?`,
  }
}

export const REASK_CONSENT: L = {
  en: 'So, may our team message or call you on this number? You can type STOP anytime.',
  hi: 'तो, क्या हमारी टीम इस नंबर पर मैसेज या फ़ोन कर सकती है? कभी भी STOP लिख सकते हैं।',
  hl: 'Toh, kya hamari team is number par message ya call kar sakti hai? Kabhi bhi STOP likh sakte hain.',
  mr: 'तर, आमची टीम या नंबरवर मेसेज किंवा फोन करू शकते का? केव्हाही STOP लिहू शकता.',
}

export const REASK_SLOT: L = {
  en: 'So, what time of day suits you for the call?',
  hi: 'तो, कॉल के लिए दिन का कौन सा समय ठीक रहेगा?',
  hl: 'Toh, call ke liye din ka kaunsa time theek rahega?',
  mr: 'तर, कॉलसाठी दिवसाची कोणती वेळ सोयीची?',
}

export const SLOT_PICK_LABEL: L = {
  en: 'Choose a time',
  hi: 'समय चुनें',
  hl: 'Time chunein',
  mr: 'वेळ निवडा',
}

/** "GST lagega?" asked on its own. */
export function gstAnswer(k: KakaKnowledge): L {
  if (k.pricing.gstChargedNow) {
    return {
      en: 'Yes ji, GST is added to the price, and you see it before you pay.',
      hi: 'जी हाँ, दाम पर GST जुड़ता है, और पेमेंट से पहले दिख जाता है।',
      hl: 'Ji haan, daam par GST judta hai, aur payment se pehle dikh jaata hai.',
      mr: 'हो जी, किमतीवर GST लागतो, आणि पेमेंटआधी दिसतो.',
    }
  }
  return {
    en: "No GST is charged for now, ji. If that changes, we'll tell you before your next payment.",
    hi: 'अभी कोई GST नहीं लिया जाता जी। अगर यह बदला, तो अगली पेमेंट से पहले हम बताएँगे।',
    hl: 'Abhi koi GST nahi liya jaata ji. Agar ye badla, to agli payment se pehle hum batayenge.',
    mr: 'सध्या कोणताही GST आकारला जात नाही जी. यात बदल झाला, तर पुढच्या पेमेंटपूर्वी आम्ही कळवू.',
  }
}

/** A question Kaka can't answer, asked mid-way: no button, the step carries on. */
export const UNSURE_INLINE: L = {
  en: "I'm not fully sure about that, ji, and I don't want to guess. Our team will confirm it for you.",
  hi: 'इस बारे में मुझे पक्का नहीं पता जी, अंदाज़ा नहीं लगाऊँगा। हमारी टीम आपको कन्फ़र्म कर देगी।',
  hl: 'Is baare mein mujhe pakka nahi pata ji, andaaza nahi lagaunga. Hamari team aapko confirm kar degi.',
  mr: 'याबद्दल मला खात्री नाही जी, अंदाज लावणार नाही. आमची टीम तुम्हाला कन्फर्म करेल.',
}

/** The same button tapped again: point up instead of sending it all again. */
export const SAME_TAP: L = {
  en: "That's just above, ji 🙏",
  hi: 'ये बस ऊपर है जी 🙏',
  hl: 'Ye bas upar hai ji 🙏',
  mr: 'हे अगदी वर आहे जी 🙏',
}

/** After the signup link: a tap on an old button, or a question that was already answered. */
export const ALREADY_DONE: L = {
  en: "That's done, ji 🙏 Your setup link is in the message above. Type here if you have any question.",
  hi: 'ये हो गया जी 🙏 सेटअप का लिंक ऊपर वाले मैसेज में है। कोई सवाल हो तो यहीं लिखिए।',
  hl: 'Ye ho gaya ji 🙏 Setup ka link upar wale message mein hai. Koi sawaal ho to yahin likhiye.',
  mr: 'हे झालं जी 🙏 सेटअपची लिंक वरच्या मेसेजमध्ये आहे. काही प्रश्न असेल तर इथेच लिहा.',
}

export const ALREADY_DONE_CALL: L = {
  en: "That's noted, ji 🙏 Our team will call you at the time you picked. Type here if you have any question.",
  hi: 'ये नोट हो गया जी 🙏 हमारी टीम आपके चुने समय पर फ़ोन करेगी। कोई सवाल हो तो यहीं लिखिए।',
  hl: 'Ye note ho gaya ji 🙏 Hamari team aapke chune time par call karegi. Koi sawaal ho to yahin likhiye.',
  mr: 'हे नोंदवलं जी 🙏 आमची टीम तुम्ही निवडलेल्या वेळी फोन करेल. काही प्रश्न असेल तर इथेच लिहा.',
}

/** "price" after the signup link: one line, no buttons, no second link. */
export function priceAfterSignup(k: KakaKnowledge, linkSent = true): L {
  const plan = k.pricing.plans.find((p) => p.id === 'dukaan') ?? k.pricing.plans.find((p) => p.monthlyInr > 0)
  const price = plan ? formatInr(plan.monthlyInr) : ''
  const name = plan?.name ?? 'Dukaan'
  const gst = k.pricing.gstChargedNow
    ? { en: 'plus GST', hi: '+ GST', hl: '+ GST', mr: '+ GST' }
    : { en: 'GST not charged currently', hi: 'अभी GST नहीं लिया जाता', hl: 'abhi GST nahi liya jaata', mr: 'सध्या GST आकारला जात नाही' }
  const tail = linkSent
    ? { en: ' Your setup link is in the message above 🙏', hi: ' सेटअप का लिंक ऊपर वाले मैसेज में है 🙏', hl: ' Setup ka link upar wale message mein hai 🙏', mr: ' सेटअपची लिंक वरच्या मेसेजमध्ये आहे 🙏' }
    : { en: ' 🙏', hi: ' 🙏', hl: ' 🙏', mr: ' 🙏' }
  return {
    en: `The *${name}* plan is ${price} a month, ${TRIAL_DAYS} days free, ${gst.en}.${tail.en}`,
    hi: `*${name}* प्लान ${price} महीना है, ${TRIAL_DAYS} दिन फ़्री, ${gst.hi}।${tail.hi}`,
    hl: `*${name}* plan ${price} mahina hai, ${TRIAL_DAYS} din free, ${gst.hl}.${tail.hl}`,
    mr: `*${name}* प्लॅन ${price} महिना, ${TRIAL_DAYS} दिवस मोफत, ${gst.mr}.${tail.mr}`,
  }
}
