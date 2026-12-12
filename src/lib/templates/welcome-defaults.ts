import type { LibraryIndustry } from './library';

export type WelcomeLang = 'hinglish' | 'en' | 'hi' | 'mr';

export const WELCOME_LANGS: { id: WelcomeLang; label: string }[] = [
  { id: 'hinglish', label: 'Hinglish' },
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'mr', label: 'मराठी' },
];

export const WELCOME_MAX = 1000;

/**
 * Pre-written welcome messages per business type and language.
 * `{{shop}}` is replaced with the business name when a preset is applied;
 * `{{name}}` stays and is filled with the customer's name when sent.
 * Hindi and Marathi wording should be reviewed by a native speaker.
 */
const W: Record<LibraryIndustry, Record<WelcomeLang, string>> = {
  general: {
    hinglish: 'Namaste {{name}} ji! 🙏 {{shop}} mein aapka swagat hai. Aap kis cheez ke baare mein jaanna chahte hain? Hum jaldi reply karenge.',
    en: 'Hello {{name}}! 🙏 Welcome to {{shop}}. How can we help you today? We will reply shortly.',
    hi: 'नमस्ते {{name}} जी! 🙏 {{shop}} में आपका स्वागत है। आप किस बारे में जानना चाहते हैं? हम जल्दी जवाब देंगे।',
    mr: 'नमस्कार {{name}}! 🙏 {{shop}} मध्ये तुमचे स्वागत आहे. तुम्हाला कशाबद्दल जाणून घ्यायचे आहे? आम्ही लवकरच उत्तर देऊ.',
  },
  coaching: {
    hinglish: 'Namaste {{name}} ji! 📚 {{shop}} mein aapka swagat hai. Kaunsi class ya batch ke baare mein jaanna hai? Free demo class bhi book kar sakte hain.',
    en: 'Hello {{name}}! 📚 Welcome to {{shop}}. Which class or batch are you interested in? You can also book a free demo class.',
    hi: 'नमस्ते {{name}} जी! 📚 {{shop}} में आपका स्वागत है। आप कौन सी क्लास या बैच के बारे में जानना चाहते हैं? फ्री डेमो क्लास भी बुक कर सकते हैं।',
    mr: 'नमस्कार {{name}}! 📚 {{shop}} मध्ये तुमचे स्वागत आहे. कोणता वर्ग किंवा बॅच हवा आहे? मोफत डेमो क्लासही बुक करू शकता.',
  },
  food: {
    hinglish: 'Namaste {{name}} ji! 🎂 {{shop}} mein aapka swagat hai. Kya order karna hai? Menu aur price ke liye reply karein.',
    en: 'Hello {{name}}! 🎂 Welcome to {{shop}}. What would you like to order? Reply for our menu and prices.',
    hi: 'नमस्ते {{name}} जी! 🎂 {{shop}} में आपका स्वागत है। क्या ऑर्डर करना है? मेन्यू और कीमत के लिए जवाब दें।',
    mr: 'नमस्कार {{name}}! 🎂 {{shop}} मध्ये तुमचे स्वागत आहे. काय ऑर्डर करायचे आहे? मेनू आणि किमतीसाठी उत्तर द्या.',
  },
  fashion: {
    hinglish: 'Namaste {{name}} ji! 👗 {{shop}} mein aapka swagat hai. Kaunsa design ya occasion dhoondh rahe hain? Photos bhej dete hain.',
    en: 'Hello {{name}}! 👗 Welcome to {{shop}}. What design or occasion are you looking for? We can send you photos.',
    hi: 'नमस्ते {{name}} जी! 👗 {{shop}} में आपका स्वागत है। आप कौन सा डिज़ाइन या मौका देख रहे हैं? हम फोटो भेज देते हैं।',
    mr: 'नमस्कार {{name}}! 👗 {{shop}} मध्ये तुमचे स्वागत आहे. कोणता डिझाइन किंवा प्रसंग हवा आहे? आम्ही फोटो पाठवतो.',
  },
  clinic: {
    hinglish: 'Namaste {{name}} ji! 🩺 {{shop}} mein aapka swagat hai. Appointment book karna hai ya koi sawal hai? Bataiye, hum madad karenge.',
    en: 'Hello {{name}}! 🩺 Welcome to {{shop}}. Would you like to book an appointment, or do you have a question? We are here to help.',
    hi: 'नमस्ते {{name}} जी! 🩺 {{shop}} में आपका स्वागत है। अपॉइंटमेंट बुक करना है या कोई सवाल है? बताइए, हम मदद करेंगे।',
    mr: 'नमस्कार {{name}}! 🩺 {{shop}} मध्ये तुमचे स्वागत आहे. अपॉइंटमेंट बुक करायची आहे का काही प्रश्न आहे? सांगा, आम्ही मदत करू.',
  },
  realestate: {
    hinglish: 'Namaste {{name}} ji! 🏠 {{shop}} mein aapka swagat hai. Aap kaunsa property type aur budget dekh rahe hain? Site visit bhi arrange kar sakte hain.',
    en: 'Hello {{name}}! 🏠 Welcome to {{shop}}. What property type and budget are you looking at? We can also arrange a site visit.',
    hi: 'नमस्ते {{name}} जी! 🏠 {{shop}} में आपका स्वागत है। आप कौन सी प्रॉपर्टी और कितना बजट देख रहे हैं? साइट विज़िट भी करवा सकते हैं।',
    mr: 'नमस्कार {{name}}! 🏠 {{shop}} मध्ये तुमचे स्वागत आहे. कोणती प्रॉपर्टी आणि बजेट पाहत आहात? साइट व्हिजिटही ठरवू शकतो.',
  },
  salon: {
    hinglish: 'Namaste {{name}} ji! 💇 {{shop}} mein aapka swagat hai. Kaunsi service book karni hai? Time bataiye, hum slot confirm kar denge.',
    en: 'Hello {{name}}! 💇 Welcome to {{shop}}. Which service would you like to book? Tell us a time and we will confirm a slot.',
    hi: 'नमस्ते {{name}} जी! 💇 {{shop}} में आपका स्वागत है। कौन सी सर्विस बुक करनी है? समय बताइए, हम स्लॉट कन्फर्म कर देंगे।',
    mr: 'नमस्कार {{name}}! 💇 {{shop}} मध्ये तुमचे स्वागत आहे. कोणती सेवा बुक करायची आहे? वेळ सांगा, आम्ही स्लॉट निश्चित करू.',
  },
};

export function welcomeDefault(
  industry: LibraryIndustry,
  lang: WelcomeLang,
  shopName: string,
): string {
  const text = (W[industry] ?? W.general)[lang];
  return text.replace(/\{\{shop\}\}/g, shopName.trim() || 'our shop');
}

/** Replaces {{name}} with a sample customer name for the live preview. */
export function previewWelcome(text: string, sampleName = 'Aarav'): string {
  return text.replace(/\{\{\s*name\s*\}\}/g, sampleName);
}
