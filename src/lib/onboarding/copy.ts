// Words on the /onboarding pages, in English, Hindi and Marathi, one
// language at a time. Kept here instead of messages/*.json because the
// setup journey offers only these three (the app's other languages
// would otherwise need copies of every line).

import type { BusinessType, ReminderPref, ReplyLang, UiLang } from './steps'

type L = Record<UiLang, string>

export const ONB = {
  title: { en: 'Set up your shop', hi: 'अपनी दुकान सेट करें', mr: 'तुमचं दुकान सेट करा' },
  stepOf: { en: 'Step {n} of {total}', hi: 'स्टेप {n} / {total}', mr: 'स्टेप {n} / {total}' },
  language: { en: 'Language', hi: 'भाषा', mr: 'भाषा' },
  saveContinue: { en: 'Save and continue', hi: 'सेव करें और आगे बढ़ें', mr: 'सेव्ह करा आणि पुढे चला' },
  saving: { en: 'Saving…', hi: 'सेव हो रहा है…', mr: 'सेव्ह होत आहे…' },
  saved: { en: 'Saved', hi: 'सेव हो गया', mr: 'सेव्ह झालं' },
  back: { en: 'Back', hi: 'पीछे', mr: 'मागे' },
  skip: { en: 'Skip for now', hi: 'अभी छोड़ें', mr: 'आत्ता वगळा' },
  finishLater: { en: 'Finish later', hi: 'बाद में पूरा करें', mr: 'नंतर पूर्ण करा' },
  optional: { en: 'Optional', hi: 'ज़रूरी नहीं', mr: 'ऐच्छिक' },
  resumed: {
    en: 'Welcome back. We saved your answers, so you can continue from here.',
    hi: 'फिर से स्वागत है। आपके जवाब सेव हैं, यहीं से आगे बढ़िए।',
    mr: 'पुन्हा स्वागत. तुमची उत्तरं सेव्ह आहेत, इथून पुढे चला.',
  },
  viewOnly: {
    en: 'Only the shop owner or an admin can change these answers.',
    hi: 'ये जवाब सिर्फ़ दुकान मालिक या एडमिन बदल सकते हैं।',
    mr: 'ही उत्तरं फक्त दुकानाचे मालक किंवा अ‍ॅडमिन बदलू शकतात.',
  },

  business: {
    title: { en: 'What does your business sell?', hi: 'आपका कारोबार किस चीज़ का है?', mr: 'तुमचा व्यवसाय कशाचा आहे?' },
    why: {
      en: 'So Kakaji talks to your customers the way your kind of shop does.',
      hi: 'ताकि काकाजी आपके ग्राहकों से आपकी दुकान के हिसाब से बात करें।',
      mr: 'म्हणजे काकाजी तुमच्या ग्राहकांशी तुमच्या दुकानाप्रमाणे बोलतील.',
    },
    otherLabel: { en: 'What do you sell?', hi: 'आप क्या बेचते हैं?', mr: 'तुम्ही काय विकता?' },
    otherPlaceholder: { en: 'For example: jewellery', hi: 'जैसे: ज्वेलरी', mr: 'उदा: दागिने' },
  },
  shop: {
    title: { en: 'About your shop', hi: 'आपकी दुकान के बारे में', mr: 'तुमच्या दुकानाबद्दल' },
    why: {
      en: 'Your shop name and city go on your bills, so customers know they reached the right shop.',
      hi: 'दुकान का नाम और शहर आपके बिल पर आते हैं, ताकि ग्राहक जानें कि वे सही दुकान पर पहुँचे हैं।',
      mr: 'दुकानाचं नाव आणि शहर तुमच्या बिलावर येतं, म्हणजे ग्राहकांना कळतं ते योग्य दुकानात आले आहेत.',
    },
    shopName: { en: 'Shop name', hi: 'दुकान का नाम', mr: 'दुकानाचं नाव' },
    shopNamePh: { en: 'For example: Sharma General Store', hi: 'जैसे: शर्मा जनरल स्टोर', mr: 'उदा: पाटील जनरल स्टोअर' },
    ownerName: { en: 'Your name', hi: 'आपका नाम', mr: 'तुमचं नाव' },
    ownerNamePh: { en: 'For example: Ramesh Sharma', hi: 'जैसे: रमेश शर्मा', mr: 'उदा: रमेश पाटील' },
    city: { en: 'City', hi: 'शहर', mr: 'शहर' },
    cityPh: { en: 'For example: Nagpur', hi: 'जैसे: नागपुर', mr: 'उदा: नागपूर' },
  },
  whatsapp: {
    title: { en: 'WhatsApp and language', hi: 'WhatsApp और भाषा', mr: 'WhatsApp आणि भाषा' },
    why: {
      en: 'This is the number your customers message. We use it to set up and test your shop.',
      hi: 'यही वह नंबर है जिस पर आपके ग्राहक मैसेज करते हैं। इससे आपकी दुकान सेट और टेस्ट होती है।',
      mr: 'हाच तो नंबर ज्यावर तुमचे ग्राहक मेसेज करतात. त्याने तुमचं दुकान सेट आणि टेस्ट होतं.',
    },
    number: { en: 'Business WhatsApp number', hi: 'दुकान का WhatsApp नंबर', mr: 'दुकानाचा WhatsApp नंबर' },
    numberPh: { en: '98765 43210', hi: '98765 43210', mr: '98765 43210' },
    replyLang: { en: 'Kakaji replies to customers in', hi: 'काकाजी ग्राहकों को इस भाषा में जवाब देंगे', mr: 'काकाजी ग्राहकांना या भाषेत उत्तर देतील' },
    replyLangWhy: {
      en: 'If a customer writes in another language, Kakaji replies in theirs.',
      hi: 'ग्राहक दूसरी भाषा में लिखे, तो काकाजी उसी में जवाब देंगे।',
      mr: 'ग्राहकाने दुसऱ्या भाषेत लिहिलं तर काकाजी त्याच भाषेत उत्तर देतील.',
    },
  },
  catalogue: {
    title: { en: 'Products or services', hi: 'प्रोडक्ट या सर्विस', mr: 'प्रॉडक्ट किंवा सेवा' },
    why: {
      en: 'Kakaji answers price questions only from this list. Add a few now; you can add more later.',
      hi: 'काकाजी दाम सिर्फ़ इसी लिस्ट से बताते हैं। अभी कुछ डालिए, बाकी बाद में जोड़ सकते हैं।',
      mr: 'काकाजी किंमत फक्त याच यादीतून सांगतात. आत्ता थोडे टाका, बाकीचे नंतर जोडू शकता.',
    },
    item: { en: 'Item', hi: 'चीज़', mr: 'वस्तू' },
    itemPh: { en: 'For example: Haircut', hi: 'जैसे: आटा 5 किलो', mr: 'उदा: पीठ 5 किलो' },
    price: { en: 'Price (₹)', hi: 'दाम (₹)', mr: 'किंमत (₹)' },
    pricePh: { en: '250', hi: '250', mr: '250' },
    add: { en: 'Add another item', hi: 'एक और जोड़ें', mr: 'अजून एक जोडा' },
    remove: { en: 'Remove', hi: 'हटाएँ', mr: 'काढा' },
    noPriceNote: {
      en: 'Items without a price are saved, but Kakaji will ask you before quoting them.',
      hi: 'बिना दाम वाली चीज़ें सेव होंगी, पर उनका दाम बताने से पहले काकाजी आपसे पूछेंगे।',
      mr: 'किंमत नसलेल्या वस्तू सेव्ह होतील, पण त्यांची किंमत सांगण्याआधी काकाजी तुम्हाला विचारतील.',
    },
  },
  reminders: {
    title: { en: 'Payment reminders', hi: 'पेमेंट रिमाइंडर', mr: 'पेमेंट रिमाइंडर' },
    why: {
      en: 'Tell us how you like to remind customers who still owe you. You can change this later.',
      hi: 'बताइए, जिनका पैसा बाकी है उन्हें आप कैसे याद दिलाना पसंद करते हैं। बाद में बदल सकते हैं।',
      mr: 'ज्यांचे पैसे बाकी आहेत त्यांना तुम्ही कशी आठवण करून देता ते सांगा. नंतर बदलू शकता.',
    },
  },
  golive: {
    title: { en: 'Test and go live', hi: 'टेस्ट करें और चालू करें', mr: 'टेस्ट करा आणि सुरू करा' },
    why: {
      en: 'Check these before customers start writing. You can go live now and finish the rest later.',
      hi: 'ग्राहकों के लिखने से पहले ये देख लीजिए। अभी चालू करके बाकी बाद में पूरा कर सकते हैं।',
      mr: 'ग्राहक लिहायला लागण्याआधी हे तपासा. आत्ता सुरू करून बाकीचं नंतर पूर्ण करू शकता.',
    },
    whatsapp: { en: 'WhatsApp number connected', hi: 'WhatsApp नंबर जुड़ा', mr: 'WhatsApp नंबर जोडला' },
    whatsappAction: { en: 'Connect', hi: 'जोड़ें', mr: 'जोडा' },
    ai: { en: 'Kakaji replies turned on', hi: 'काकाजी के जवाब चालू', mr: 'काकाजींची उत्तरं सुरू' },
    aiAction: { en: 'Turn on', hi: 'चालू करें', mr: 'सुरू करा' },
    products: { en: 'Products added', hi: 'प्रोडक्ट जोड़े', mr: 'प्रॉडक्ट जोडले' },
    productsAction: { en: 'Add', hi: 'जोड़ें', mr: 'जोडा' },
    test: { en: 'Test message received', hi: 'टेस्ट मैसेज आया', mr: 'टेस्ट मेसेज आला' },
    testHow: {
      en: 'From another phone, send "Hi" to your business number.',
      hi: 'किसी दूसरे फ़ोन से अपने दुकान के नंबर पर "Hi" भेजिए।',
      mr: 'दुसऱ्या फोनवरून तुमच्या दुकानाच्या नंबरवर "Hi" पाठवा.',
    },
    testAction: { en: 'Test on WhatsApp', hi: 'WhatsApp पर टेस्ट करें', mr: 'WhatsApp वर टेस्ट करा' },
    refresh: { en: 'Check again', hi: 'फिर से देखें', mr: 'पुन्हा तपासा' },
    done: { en: 'Done', hi: 'हो गया', mr: 'झालं' },
    open: { en: 'To do', hi: 'बाकी', mr: 'बाकी' },
    finish: { en: 'Go live', hi: 'चालू करें', mr: 'सुरू करा' },
  },
  success: {
    title: { en: 'You are all set, {name} ji!', hi: 'सब तैयार है, {name} जी!', mr: 'सगळं तयार आहे, {name} जी!' },
    readyHeading: { en: 'What is ready', hi: 'क्या तैयार है', mr: 'काय तयार आहे' },
    readyShop: { en: '{shop}, {city}', hi: '{shop}, {city}', mr: '{shop}, {city}' },
    readyNumber: { en: 'WhatsApp number {number}', hi: 'WhatsApp नंबर {number}', mr: 'WhatsApp नंबर {number}' },
    readyLang: { en: 'Replies in {lang}', hi: 'जवाब {lang} में', mr: 'उत्तरं {lang} मध्ये' },
    readyItems: { en: '{count} items in your list', hi: 'लिस्ट में {count} चीज़ें', mr: 'यादीत {count} वस्तू' },
    readyReminders: { en: 'Reminders: {pref}', hi: 'रिमाइंडर: {pref}', mr: 'रिमाइंडर: {pref}' },
    firstHeading: { en: 'What Kakaji will do first', hi: 'काकाजी सबसे पहले क्या करेंगे', mr: 'काकाजी आधी काय करतील' },
    firstReply: {
      en: 'Reply to new customer messages in {lang}, day and night',
      hi: 'नए ग्राहकों के मैसेज का {lang} में जवाब, दिन-रात',
      mr: 'नव्या ग्राहकांच्या मेसेजला {lang} मध्ये उत्तर, दिवस-रात्र',
    },
    firstPrices: {
      en: 'Tell prices only from your list',
      hi: 'दाम सिर्फ़ आपकी लिस्ट से बताना',
      mr: 'किंमत फक्त तुमच्या यादीतून सांगणं',
    },
    firstHandoff: {
      en: 'Pass the chat to you when it is not sure',
      hi: 'पक्का न हो तो चैट आपको सौंपना',
      mr: 'खात्री नसेल तर चॅट तुमच्याकडे देणं',
    },
    needsAi: {
      en: 'Kakaji starts replying once you turn on replies in AI Agents.',
      hi: 'AI एजेंट में जवाब चालू करते ही काकाजी जवाब देने लगेंगे।',
      mr: 'AI एजंटमध्ये उत्तरं सुरू करताच काकाजी उत्तर द्यायला लागतील.',
    },
    test: { en: 'Test on WhatsApp', hi: 'WhatsApp पर टेस्ट करें', mr: 'WhatsApp वर टेस्ट करा' },
    dashboard: { en: 'Go to dashboard', hi: 'डैशबोर्ड पर जाएँ', mr: 'डॅशबोर्डवर जा' },
  },
  errors: {
    pickBusiness: { en: 'Please pick one.', hi: 'कृपया एक चुनिए।', mr: 'कृपया एक निवडा.' },
    otherText: { en: 'Please write what you sell, in a few words.', hi: 'कृपया कुछ शब्दों में लिखिए कि आप क्या बेचते हैं।', mr: 'कृपया थोडक्यात लिहा तुम्ही काय विकता.' },
    shopName: { en: 'Please write your shop name.', hi: 'कृपया दुकान का नाम लिखिए।', mr: 'कृपया दुकानाचं नाव लिहा.' },
    ownerName: { en: 'Please write your name.', hi: 'कृपया अपना नाम लिखिए।', mr: 'कृपया तुमचं नाव लिहा.' },
    city: { en: 'Please write your city.', hi: 'कृपया शहर लिखिए।', mr: 'कृपया शहर लिहा.' },
    number: {
      en: 'Please write a 10-digit Indian mobile number, like 98765 43210.',
      hi: 'कृपया 10 अंकों का मोबाइल नंबर लिखिए, जैसे 98765 43210।',
      mr: 'कृपया 10 अंकी मोबाईल नंबर लिहा, जसा 98765 43210.',
    },
    replyLang: { en: 'Please pick a language.', hi: 'कृपया भाषा चुनिए।', mr: 'कृपया भाषा निवडा.' },
    itemName: { en: 'Please write the item name.', hi: 'कृपया चीज़ का नाम लिखिए।', mr: 'कृपया वस्तूचं नाव लिहा.' },
    itemPrice: { en: 'Please write the price as a number, like 250.', hi: 'कृपया दाम अंकों में लिखिए, जैसे 250।', mr: 'कृपया किंमत अंकांत लिहा, जसं 250.' },
    tooManyItems: { en: 'Please add up to 10 items here. You can add more later.', hi: 'यहाँ 10 तक चीज़ें डालिए, बाकी बाद में।', mr: 'इथे 10 पर्यंत वस्तू टाका, बाकीच्या नंतर.' },
    noItems: { en: 'Add at least one item, or tap Skip for now.', hi: 'कम से कम एक चीज़ डालिए, या "अभी छोड़ें" दबाइए।', mr: 'किमान एक वस्तू टाका, किंवा "आत्ता वगळा" दाबा.' },
    pickReminder: { en: 'Please pick one, or tap Skip for now.', hi: 'कृपया एक चुनिए, या "अभी छोड़ें" दबाइए।', mr: 'कृपया एक निवडा, किंवा "आत्ता वगळा" दाबा.' },
    cannotSkip: { en: 'This step is needed to go live.', hi: 'चालू करने के लिए यह स्टेप ज़रूरी है।', mr: 'सुरू करण्यासाठी हा स्टेप आवश्यक आहे.' },
    finishEarlier: { en: 'Please finish the earlier steps first.', hi: 'कृपया पहले पिछले स्टेप पूरे कीजिए।', mr: 'कृपया आधीचे स्टेप आधी पूर्ण करा.' },
    saveFailed: {
      en: 'Could not save. Please check your internet and try again.',
      hi: 'सेव नहीं हुआ। इंटरनेट देखकर फिर से कोशिश कीजिए।',
      mr: 'सेव्ह झालं नाही. इंटरनेट तपासून पुन्हा प्रयत्न करा.',
    },
    loadFailed: {
      en: 'Could not load your setup. Please refresh the page.',
      hi: 'आपका सेटअप खुल नहीं पाया। कृपया पेज रिफ़्रेश कीजिए।',
      mr: 'तुमचा सेटअप उघडला नाही. कृपया पेज रिफ्रेश करा.',
    },
  },
} as const

export const BUSINESS_LABELS: Record<BusinessType, L> = {
  kirana: { en: 'Kirana / General store', hi: 'किराना / जनरल स्टोर', mr: 'किराणा / जनरल स्टोअर' },
  clothes: { en: 'Clothes / Boutique', hi: 'कपड़े / बुटीक', mr: 'कपडे / बुटीक' },
  mobile: { en: 'Mobile / Electronics', hi: 'मोबाइल / इलेक्ट्रॉनिक्स', mr: 'मोबाईल / इलेक्ट्रॉनिक्स' },
  medical: { en: 'Medical / Pharmacy', hi: 'मेडिकल / फार्मेसी', mr: 'मेडिकल / फार्मसी' },
  hardware: { en: 'Hardware / Paints', hi: 'हार्डवेयर / पेंट', mr: 'हार्डवेअर / पेंट' },
  salon: { en: 'Salon / Parlour', hi: 'सैलून / पार्लर', mr: 'सलून / पार्लर' },
  clinic: { en: 'Clinic / Doctor', hi: 'क्लिनिक / डॉक्टर', mr: 'क्लिनिक / डॉक्टर' },
  food: { en: 'Restaurant / Sweets', hi: 'रेस्टोरेंट / मिठाई', mr: 'हॉटेल / मिठाई' },
  wholesale: { en: 'Wholesale / Distributor', hi: 'होलसेल / डिस्ट्रीब्यूटर', mr: 'होलसेल / वितरक' },
  other: { en: 'Something else', hi: 'कुछ और', mr: 'दुसरं काही' },
}

export const REPLY_LANG_LABELS: Record<ReplyLang, string> = {
  en: 'English',
  hi: 'हिंदी',
  hl: 'Hinglish',
  mr: 'मराठी',
}

export const REMINDER_LABELS: Record<ReminderPref, L> = {
  off: { en: "Don't remind", hi: 'याद न दिलाएँ', mr: 'आठवण नको' },
  after_3_days: { en: 'Remind after 3 days', hi: '3 दिन बाद याद दिलाएँ', mr: '3 दिवसांनी आठवण द्या' },
  after_7_days: { en: 'Remind after 7 days', hi: '7 दिन बाद याद दिलाएँ', mr: '7 दिवसांनी आठवण द्या' },
}

/** Fill {name} style slots. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, k: string) => (k in values ? String(values[k]) : m))
}
