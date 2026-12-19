// Every line Kaka sends on the click-first WhatsApp journey, in
// English (en), Hindi (hi), Hinglish (hl) and Marathi (mr).
//
// No price, discount or plan detail is typed here: they are read from
// knowledge.ts so a price change is made in one place. Button labels
// stay within Meta's 20-character limit and list rows within 24; the
// tests check both.

import { SUPPORT, type Text3 } from '@/lib/pricing/config'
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
  demo: { en: 'See live demo', hi: 'लाइव डेमो देखें', hl: 'Live demo dekhein', mr: 'लाइव्ह डेमो पाहा' },
  pricing: { en: 'Pricing', hi: 'कीमत जानें', hl: 'Price jaanein', mr: 'किंमत पाहा' },
  human: { en: 'Talk to a person', hi: 'टीम से बात करें', hl: 'Team se baat', mr: 'टीमशी बोला' },
  offer: { en: 'See the offer', hi: 'ऑफ़र देखें', hl: 'Offer dekhein', mr: 'ऑफर पाहा' },
  menu: { en: 'Main menu', hi: 'मुख्य मेनू', hl: 'Main menu', mr: 'मुख्य मेनू' },
  startOnboarding: { en: 'Start onboarding', hi: 'शुरू करें', hl: 'Shuru karein', mr: 'सुरू करा' },
  bookCall: { en: 'Book a call', hi: 'कॉल बुक करें', hl: 'Call book karein', mr: 'कॉल बुक करा' },
  ask: { en: 'Ask a question', hi: 'सवाल पूछें', hl: 'Sawaal poochein', mr: 'प्रश्न विचारा' },
  consentYes: { en: 'Yes, that is fine', hi: 'हाँ, ठीक है', hl: 'Haan, theek hai', mr: 'हो, चालेल' },
  consentNo: { en: 'No, not now', hi: 'नहीं, अभी नहीं', hl: 'Nahi, abhi nahi', mr: 'नको, आत्ता नाही' },
  morning: { en: 'Morning', hi: 'सुबह', hl: 'Subah', mr: 'सकाळी' },
  afternoon: { en: 'Afternoon', hi: 'दोपहर', hl: 'Dopahar', mr: 'दुपारी' },
  evening: { en: 'Evening', hi: 'शाम', hl: 'Shaam', mr: 'संध्याकाळी' },
  continue: { en: 'Continue', hi: 'आगे बढ़ें', hl: 'Aage badhein', mr: 'पुढे चला' },
  topics: { en: 'See topics', hi: 'विषय देखें', hl: 'Topics dekhein', mr: 'विषय पाहा' },
  shopType: { en: 'Choose shop type', hi: 'दुकान चुनें', hl: 'Dukaan chunein', mr: 'दुकान निवडा' },
} satisfies Record<string, L>

/** Grey footer on every menu-style message (≤ 60 chars). */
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

export const ASK_BUSINESS: L = {
  en: 'What kind of shop or business do you run?',
  hi: 'सेठ जी, आपकी दुकान या कारोबार किस चीज़ का है?',
  hl: 'Seth ji, aapki dukaan ya business kis cheez ka hai?',
  mr: 'शेठजी, तुमचं दुकान किंवा व्यवसाय कशाचा आहे?',
}

export function mainMenu(biz: string | null): L {
  if (!biz) {
    return {
      en: 'What would you like to see first?',
      hi: 'आप पहले क्या देखना चाहेंगे?',
      hl: 'Aap pehle kya dekhna chahenge?',
      mr: 'तुम्हाला आधी काय पाहायला आवडेल?',
    }
  }
  return {
    en: `Good. Let me show you how FolloUp helps a ${biz} business. What would you like to see first?`,
    hi: `बढ़िया! ${biz} के कारोबार में FolloUp कैसे मदद करता है, मैं दिखाता हूँ। पहले क्या देखना चाहेंगे?`,
    hl: `Badhiya! ${biz} ke business mein FolloUp kaise madad karta hai, main dikhata hoon. Pehle kya dekhna chahenge?`,
    mr: `छान! ${biz} व्यवसायात FolloUp कशी मदत करतं ते दाखवतो. आधी काय पाहायचं आहे?`,
  }
}

export type DemoGroup = 'retail' | 'fashion' | 'service' | 'food'

export function demoGroup(biz: BizId | null): DemoGroup {
  switch (biz) {
    case 'clothes':
      return 'fashion'
    case 'salon':
    case 'clinic':
      return 'service'
    case 'food':
      return 'food'
    default:
      return 'retail'
  }
}

const DEMO_SAMPLE: Record<DemoGroup, L> = {
  retail: {
    en: '👤 *Customer (10 pm):* Do you have 5 kg atta? Can you deliver?\n🤖 *Your shop:* Yes ji, 5 kg atta is on our list 🙏 Please send your address. I\'ll share the total and a UPI payment link.',
    hi: '👤 *ग्राहक (रात 10 बजे):* 5 किलो आटा है? घर भेज दोगे?\n🤖 *आपकी दुकान:* जी हाँ, 5 किलो आटा हमारी लिस्ट में है 🙏 अपना पता भेज दीजिए, मैं कुल बिल और UPI पेमेंट लिंक भेजता हूँ।',
    hl: '👤 *Customer (raat 10 baje):* 5 kg atta hai? Ghar bhej doge?\n🤖 *Aapki dukaan:* Ji haan, 5 kg atta hamari list mein hai 🙏 Apna address bhej dijiye, main total bill aur UPI payment link bhejta hoon.',
    mr: '👤 *ग्राहक (रात्री 10 वाजता):* 5 किलो पीठ आहे का? घरी पाठवाल का?\n🤖 *तुमचं दुकान:* हो जी, 5 किलो पीठ आमच्या यादीत आहे 🙏 तुमचा पत्ता पाठवा, मी एकूण बिल आणि UPI पेमेंट लिंक पाठवतो.',
  },
  fashion: {
    en: '👤 *Customer (voice note):* "Do you have a red lehenga for a wedding?"\n🤖 *Your shop:* Yes ji, we have lehengas in red 🙏 What size and budget? I\'ll share it with the owner, who will send photos.',
    hi: '👤 *ग्राहक (वॉइस नोट):* "शादी के लिए लाल लहंगा है क्या?"\n🤖 *आपकी दुकान:* जी हाँ, लाल लहंगे हैं 🙏 साइज़ और बजट बताइए, मालिक फ़ोटो भेज देंगे।',
    hl: '👤 *Customer (voice note):* "Shaadi ke liye red lehenga hai kya?"\n🤖 *Aapki dukaan:* Ji haan, red lehenge hain 🙏 Size aur budget bataiye, maalik photos bhej denge.',
    mr: '👤 *ग्राहक (व्हॉइस नोट):* "लग्नासाठी लाल लेहेंगा आहे का?"\n🤖 *तुमचं दुकान:* हो जी, लाल लेहेंगे आहेत 🙏 साइज आणि बजेट सांगा, मालक फोटो पाठवतील.',
  },
  service: {
    en: '👤 *Customer:* Can I get an appointment tomorrow evening?\n🤖 *Your business:* Yes ji 🙏 What time suits you, 5 pm or 6 pm? I\'ll note it and the owner will confirm.',
    hi: '👤 *ग्राहक:* कल शाम का अपॉइंटमेंट मिलेगा?\n🤖 *आपका बिज़नेस:* जी हाँ 🙏 आपको कौन सा समय ठीक रहेगा, 5 बजे या 6 बजे? मैं नोट कर लेता हूँ, मालिक कन्फ़र्म करेंगे।',
    hl: '👤 *Customer:* Kal shaam ka appointment milega?\n🤖 *Aapka business:* Ji haan 🙏 Kaunsa time theek rahega, 5 baje ya 6 baje? Main note kar leta hoon, maalik confirm karenge.',
    mr: '👤 *ग्राहक:* उद्या संध्याकाळची अपॉइंटमेंट मिळेल का?\n🤖 *तुमचा व्यवसाय:* हो जी 🙏 कोणती वेळ सोयीची, 5 वाजता की 6 वाजता? मी नोंद करतो, मालक कन्फर्म करतील.',
  },
  food: {
    en: '👤 *Customer:* I need 2 kg kaju katli for Sunday.\n🤖 *Your shop:* Noted ji 🙏 2 kg kaju katli for Sunday. Please share your address or pickup time; I\'ll send the total and a UPI link.',
    hi: '👤 *ग्राहक:* रविवार के लिए 2 किलो काजू कतली चाहिए।\n🤖 *आपकी दुकान:* नोट कर लिया जी 🙏 रविवार के लिए 2 किलो काजू कतली। पता या लेने का समय बताइए, मैं कुल बिल और UPI लिंक भेजता हूँ।',
    hl: '👤 *Customer:* Sunday ke liye 2 kg kaju katli chahiye.\n🤖 *Aapki dukaan:* Note kar liya ji 🙏 Sunday ke liye 2 kg kaju katli. Address ya pickup time bataiye, main total aur UPI link bhejta hoon.',
    mr: '👤 *ग्राहक:* रविवारसाठी 2 किलो काजू कतली हवी आहे.\n🤖 *तुमचं दुकान:* नोंद केली जी 🙏 रविवारसाठी 2 किलो काजू कतली. पत्ता किंवा घ्यायला येण्याची वेळ सांगा, मी एकूण बिल आणि UPI लिंक पाठवतो.',
  },
}

export function demoMessage(group: DemoGroup): L {
  const s = DEMO_SAMPLE[group]
  return {
    en: `Here's a sample. Your customer messages late at night:\n\n${s.en}\n\nThe chat lands in your FolloUp inbox. If they don't pay, they show in your "who still owes" list. If they go quiet, they show in tomorrow's follow-up list.\n\n_Example only. Real replies use your own products and prices._`,
    hi: `एक नमूना देखिए। आपका ग्राहक देर रात मैसेज करता है:\n\n${s.hi}\n\nयह चैट आपके FolloUp इनबॉक्स में आती है। पेमेंट न आए तो "किसका बाकी है" लिस्ट में दिखता है। ग्राहक चुप हो जाए तो कल की फॉलो-अप लिस्ट में दिखता है।\n\n_यह सिर्फ़ उदाहरण है। असली जवाब आपके अपने प्रोडक्ट और दाम से बनते हैं।_`,
    hl: `Ek sample dekhiye. Aapka customer der raat message karta hai:\n\n${s.hl}\n\nYe chat aapke FolloUp inbox mein aati hai. Payment na aaye to "kiska baaki hai" list mein dikhta hai. Customer chup ho jaye to kal ki follow-up list mein dikhta hai.\n\n_Ye sirf example hai. Asli jawab aapke apne products aur daam se bante hain._`,
    mr: `एक नमुना पाहा. तुमचा ग्राहक रात्री उशिरा मेसेज करतो:\n\n${s.mr}\n\nही चॅट तुमच्या FolloUp इनबॉक्समध्ये येते. पेमेंट आलं नाही तर "कोणाचं बाकी आहे" यादीत दिसतं. ग्राहक शांत झाला तर उद्याच्या फॉलो-अप यादीत दिसतो.\n\n_हे फक्त उदाहरण आहे. खरी उत्तरं तुमच्या स्वतःच्या प्रॉडक्ट आणि किमतींवरून बनतात._`,
  }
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
  en: 'Anything else? You can also type your question.',
  hi: 'और कुछ? आप अपना सवाल लिख भी सकते हैं।',
  hl: 'Aur kuch? Aap apna sawaal likh bhi sakte hain.',
  mr: 'अजून काही? तुम्ही प्रश्न लिहूसुद्धा शकता.',
}

export const OFFER_NEXT: L = {
  en: 'How would you like to go ahead?',
  hi: 'आगे कैसे बढ़ना चाहेंगे?',
  hl: 'Aage kaise badhna chahenge?',
  mr: 'पुढे कसं जायचं?',
}

export const ASK_NAME: L = {
  en: 'Happy to help 🙏 May I know your name?',
  hi: 'ज़रूर 🙏 आपका शुभ नाम क्या है?',
  hl: 'Zaroor 🙏 Aapka shubh naam kya hai?',
  mr: 'नक्की 🙏 तुमचं नाव काय?',
}

export const NAME_INVALID: L = {
  en: 'Please type just your name, like "Ramesh Patil".',
  hi: 'कृपया सिर्फ़ अपना नाम लिखिए, जैसे "रमेश पाटील"।',
  hl: 'Please sirf apna naam likhiye, jaise "Ramesh Patil".',
  mr: 'कृपया फक्त तुमचं नाव लिहा, जसं "रमेश पाटील".',
}

export function askCity(name: string): L {
  return {
    en: `Thank you, ${name} ji. Which city is your shop in?`,
    hi: `धन्यवाद, ${name} जी। आपकी दुकान किस शहर में है?`,
    hl: `Dhanyavaad, ${name} ji. Aapki dukaan kis shehar mein hai?`,
    mr: `धन्यवाद, ${name} जी. तुमचं दुकान कोणत्या शहरात आहे?`,
  }
}

export const CITY_INVALID: L = {
  en: 'Please type just the city name, like "Nagpur".',
  hi: 'कृपया सिर्फ़ शहर का नाम लिखिए, जैसे "नागपुर"।',
  hl: 'Please sirf shehar ka naam likhiye, jaise "Nagpur".',
  mr: 'कृपया फक्त शहराचं नाव लिहा, जसं "नागपूर".',
}

export const ASK_CONSENT: L = {
  en: 'May our team message or call you on this number about FolloUp? You can type STOP anytime.',
  hi: 'क्या हमारी टीम FolloUp के बारे में इस नंबर पर आपको मैसेज या फ़ोन कर सकती है? आप कभी भी STOP लिख सकते हैं।',
  hl: 'Kya hamari team FolloUp ke baare mein is number par aapko message ya call kar sakti hai? Aap kabhi bhi STOP likh sakte hain.',
  mr: 'आमची टीम FolloUp बद्दल या नंबरवर तुम्हाला मेसेज किंवा फोन करू शकते का? तुम्ही केव्हाही STOP लिहू शकता.',
}

export const CONSENT_UNCLEAR: L = {
  en: 'Please tap Yes or No below.',
  hi: 'कृपया नीचे हाँ या नहीं दबाइए।',
  hl: 'Please neeche Haan ya Nahi dabaiye.',
  mr: 'कृपया खाली हो किंवा नको दाबा.',
}

export const ASK_CALL_SLOT: L = {
  en: 'When is a good time for our call?',
  hi: 'कॉल के लिए कौन सा समय ठीक रहेगा?',
  hl: 'Call ke liye kaunsa time theek rahega?',
  mr: 'कॉलसाठी कोणती वेळ सोयीची?',
}

export function leadDoneOnboarding(name: string, url: string): L {
  return {
    en: `Thank you, ${name} ji 🙏 Start your setup here. It takes a few minutes and your progress is saved:\n${url}\n\nIf you get stuck at any step, just message me here.`,
    hi: `धन्यवाद, ${name} जी 🙏 अपना सेटअप यहाँ से शुरू कीजिए। कुछ ही मिनट लगते हैं और प्रगति सेव रहती है:\n${url}\n\nकिसी स्टेप पर अटकें, तो यहीं मैसेज कीजिए।`,
    hl: `Dhanyavaad, ${name} ji 🙏 Apna setup yahan se shuru kijiye. Kuch hi minute lagte hain aur progress save rehti hai:\n${url}\n\nKisi step par atkein, to yahin message kijiye.`,
    mr: `धन्यवाद, ${name} जी 🙏 तुमचा सेटअप इथून सुरू करा. काही मिनिटंच लागतात आणि प्रगती सेव्ह राहते:\n${url}\n\nकोणत्याही स्टेपवर अडकलात तर इथेच मेसेज करा.`,
  }
}

export function leadDoneCall(name: string, slot: string): L {
  return {
    en: `Done, ${name} ji 🙏 Our team will call you in the ${slot.toLowerCase()}. You can keep asking me questions here meanwhile.`,
    hi: `हो गया, ${name} जी 🙏 हमारी टीम आपको ${slot} में फ़ोन करेगी। तब तक आप यहाँ मुझसे सवाल पूछ सकते हैं।`,
    hl: `Ho gaya, ${name} ji 🙏 Hamari team aapko ${slot} mein call karegi. Tab tak aap yahan mujhse sawaal pooch sakte hain.`,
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
  en: 'That button is from an earlier message. Here is where we are now:',
  hi: 'वह बटन पुराने मैसेज का है। अभी हम यहाँ हैं:',
  hl: 'Wo button purane message ka hai. Abhi hum yahan hain:',
  mr: 'ते बटण जुन्या मेसेजचं आहे. आत्ता आपण इथे आहोत:',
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

export const TAP_PLEASE: L = {
  en: 'Please tap one of the options below, or type your question.',
  hi: 'कृपया नीचे से कोई विकल्प दबाइए, या अपना सवाल लिखिए।',
  hl: 'Please neeche se koi option dabaiye, ya apna sawaal likhiye.',
  mr: 'कृपया खालीलपैकी एक पर्याय दाबा, किंवा तुमचा प्रश्न लिहा.',
}

export const TOO_MANY: L = {
  en: "We've talked a lot today 🙏 I've asked the team to take it from here; they'll reply in this chat.",
  hi: 'आज हमारी काफ़ी बात हो गई 🙏 मैंने टीम से कहा है कि आगे वे संभालें, वे इसी चैट में जवाब देंगे।',
  hl: 'Aaj hamari kaafi baat ho gayi 🙏 Maine team se kaha hai ki aage wo sambhalein, wo isi chat mein reply karenge.',
  mr: 'आज आपलं खूप बोलणं झालं 🙏 मी टीमला पुढे बघायला सांगितलं आहे, ते याच चॅटमध्ये उत्तर देतील.',
}
