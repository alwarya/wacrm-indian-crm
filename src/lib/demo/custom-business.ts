import {
  DEMO_ADMIN_ID,
  DEMO_AGENT_ID,
  DEMO_OWNER_ID,
  DEMO_ACCOUNT_ID,
  type CustomDemoBusinessConfig,
  type DemoBusinessType,
} from './mode';
import {
  createDemoSeed,
  DEMO_PIPELINE_ID,
  DEMO_STAGE_IDS,
  type DemoDatabaseState,
} from './seed';
import { withDemoLeadSources } from './lead-sources-seed';

export interface BusinessBlueprint {
  type: DemoBusinessType;
  label: string;
  emoji: string;
  primaryColor: string;
  products: Array<{ name: string; price: number }>;
  tags: Array<{ name: string; color: string }>;
  chatScenarios: Array<{
    inbound: string;
    reply?: string;
    followUpNote: string;
    aiDraft: string;
    dealValue: number;
    stage: keyof typeof DEMO_STAGE_IDS;
    unread?: boolean;
    hoursAgo: number;
  }>;
  broadcastNames: [string, string];
}

export const BUSINESS_BLUEPRINTS: Record<DemoBusinessType, BusinessBlueprint> = {
  coaching: {
    type: 'coaching',
    label: 'Coaching Center',
    emoji: '🎓',
    primaryColor: '#0b5d4f',
    products: [
      { name: 'Class 10 Board Batch', price: 12000 },
      { name: 'NEET 2026 Target Batch', price: 45000 },
      { name: 'JEE Foundation Course', price: 18500 },
    ],
    tags: [
      { name: 'NEET Aspirant', color: '#7c3aed' },
      { name: 'Class 10', color: '#2563eb' },
      { name: 'Fees Inquiry', color: '#f59e0b' },
      { name: 'Demo Attended', color: '#10b981' },
    ],
    chatScenarios: [
      {
        inbound: 'Sir NEET batch ki fees kitni hai? Morning 7am wala batch available hai kya?',
        followUpNote: 'Share NEET 2026 scholarship test + fee installment plan',
        aiDraft: 'Namaste! NEET Target Batch ki fees ₹45,000 hai (2 easy installments mein). Kal subah 7:30 AM free demo class hai — seat reserve karein? 🙏',
        dealValue: 45000,
        stage: 'interested',
        unread: true,
        hoursAgo: 2,
      },
      {
        inbound: 'Class 10 Maths + Science batch timing kya rahegi? Beti ke liye poochna tha.',
        reply: 'Namaste! Class 10 evening batch 4:30 PM se 6:30 PM hai. Fees ₹12,000 full year.',
        followUpNote: 'Follow up for Class 10 admission form',
        aiDraft: 'Namaste ji! Kal sham 4:30 PM demo lecture ke liye bhej rahe hain kya? Notes aur test series included hai 📚',
        dealValue: 12000,
        stage: 'followUp',
        unread: false,
        hoursAgo: 28,
      },
      {
        inbound: 'Bhaiya JEE crash course ka syllabus kab start hoga?',
        followUpNote: 'Send JEE batch PDF timetable',
        aiDraft: 'Hello! JEE Foundation & Crash batch Monday se shuru ho raha hai. Fees ₹18,500 hai. Kya main aapko brochure bhejun? 📄',
        dealValue: 18500,
        stage: 'newLead',
        unread: true,
        hoursAgo: 5,
      },
      {
        inbound: 'Installment mein fees bhar sakte hain kya? 50% abhi aur baaki next month?',
        reply: 'Haan bilkul, 2 installments available hain.',
        followUpNote: 'Send UPI link for 1st installment ₹6,000',
        aiDraft: 'Ji bilkul! ₹6,000 first installment se admission confirm ho jayega. UPI link bhej dun? 🙏',
        dealValue: 12000,
        stage: 'followUp',
        unread: false,
        hoursAgo: 32,
      },
    ],
    broadcastNames: ['New Batch & Scholarship Test Alert', 'Sunday Free Demo Class Reminder'],
  },
  boutique: {
    type: 'boutique',
    label: 'Boutique & Ethnic Wear',
    emoji: '👗',
    primaryColor: '#0b5d4f',
    products: [
      { name: 'Bridal Lehenga', price: 18500 },
      { name: 'Banarasi Silk Saree', price: 7999 },
      { name: 'Designer Blouse Stitching', price: 1200 },
    ],
    tags: [
      { name: 'Bridal Inquiry', color: '#db2777' },
      { name: 'VIP Customer', color: '#f59e0b' },
      { name: 'Fitting Pending', color: '#8b5cf6' },
      { name: 'Saree Lover', color: '#10b981' },
    ],
    chatScenarios: [
      {
        inbound: 'Didi bridal lehenga ka price kya hai? Maroon ya red mein milega?',
        followUpNote: 'Send bridal lehenga catalogue + book trial',
        aiDraft: 'Namaste Priya ji! Hamare Bridal Lehenga collection ₹18,500 se start hoti hai (maroon & crimson red ready hai). Aaj trial ke liye kab aayengi? ✨',
        dealValue: 18500,
        stage: 'interested',
        unread: true,
        hoursAgo: 1,
      },
      {
        inbound: 'Banarasi silk saree ₹7,999 wali abhi stock mein hai? Delivery Saturday tak ho jayegi?',
        reply: 'Haan ji, royal blue aur magenta dono available hain!',
        followUpNote: 'Confirm Banarasi saree + blouse measurement',
        aiDraft: 'Namaste ji! Banarasi Silk Saree ₹7,999 pack karne ke liye ready hai. Blouse stitching add karni hai kya (₹1,200)? 💃',
        dealValue: 9199,
        stage: 'followUp',
        unread: false,
        hoursAgo: 29,
      },
      {
        inbound: 'Designer blouse stitching kitne din mein mil jayegi aur charges kya hain?',
        followUpNote: 'Send blouse design photos + ₹1,200 quote',
        aiDraft: 'Hello! Designer blouse stitching ₹1,200 se start hoti hai aur 3 din mein ready ho jati hai. Measurement ke liye visit karein? 🌸',
        dealValue: 1200,
        stage: 'newLead',
        unread: true,
        hoursAgo: 4,
      },
      {
        inbound: 'Haldi function ke liye yellow lehenga chahiye, 15th se pehle ready hoga?',
        reply: 'Ji bilkul, custom fitting 4 din mein ho jayegi.',
        followUpNote: 'Collect 50% advance for Haldi lehenga',
        aiDraft: 'Namaste! Aapka Haldi lehenga ₹14,500 mein 12th tak ready ho jayega. Booking confirm karne ke liye token amount bhejein? 🙏',
        dealValue: 14500,
        stage: 'followUp',
        unread: false,
        hoursAgo: 36,
      },
    ],
    broadcastNames: ['Wedding Season Lehenga Collection', 'Festive Silk Saree Sale'],
  },
  bakery: {
    type: 'bakery',
    label: 'Home Bakery & Cakes',
    emoji: '🎂',
    primaryColor: '#d97706',
    products: [
      { name: 'Chocolate Truffle 1kg', price: 899 },
      { name: 'Red Velvet Heart Cake', price: 1199 },
      { name: 'Custom Theme Tier Cake', price: 2400 },
    ],
    tags: [
      { name: 'Birthday Cake', color: '#d97706' },
      { name: 'Eggless Only', color: '#10b981' },
      { name: 'Weekend Order', color: '#ec4899' },
      { name: 'Repeat Buyer', color: '#6366f1' },
    ],
    chatScenarios: [
      {
        inbound: 'Hi! Saturday 6pm ke liye 1 kg eggless Chocolate Truffle cake chahiye, price kya hoga?',
        followUpNote: 'Confirm Chocolate Truffle ₹899 + message on cake',
        aiDraft: 'Hi! 1 kg Eggless Chocolate Truffle ₹899 ka hai aur Saturday 6pm delivery available hai! Cake pe kya naam likhna hai? 🎂',
        dealValue: 899,
        stage: 'interested',
        unread: true,
        hoursAgo: 2,
      },
      {
        inbound: 'Anniversary ke liye Red Velvet cake milega? Delivery time kya rahega?',
        reply: 'Yes! Red Velvet ₹1,199 mein fresh bake ho jayega.',
        followUpNote: 'Take address + UPI advance for Red Velvet cake',
        aiDraft: 'Hello! Aapka Red Velvet cake ₹1,199 slot hold pe hai — confirm karne ke liye delivery address share karein? ❤️',
        dealValue: 1199,
        stage: 'followUp',
        unread: false,
        hoursAgo: 27,
      },
      {
        inbound: '2-tier Unicorn theme cake for daughter birthday next Sunday — rate batayiye.',
        followUpNote: 'Send 2-tier theme cake photos + ₹2,400 quote',
        aiDraft: 'Namaste! 2-tier Custom Theme Cake ₹2,400 se start hota hai (100% eggless). Kuch reference photos bhejun? 🦄',
        dealValue: 2400,
        stage: 'newLead',
        unread: true,
        hoursAgo: 6,
      },
      {
        inbound: 'Bulk brownie box (20 pcs) corporate office ke liye chahiye.',
        reply: 'Sure, 20 pcs fudge brownie box ₹1,800 mein ready kar denge.',
        followUpNote: 'Follow up on corporate brownie order',
        aiDraft: 'Hi! 20 pcs Belgian Brownie box ₹1,800 kal 11am delivery ke liye confirm karein? 📦',
        dealValue: 1800,
        stage: 'followUp',
        unread: false,
        hoursAgo: 31,
      },
    ],
    broadcastNames: ['Weekend Fresh Cakes Menu', 'Eggless Festive Hamper Pre-Booking'],
  },
  salon: {
    type: 'salon',
    label: 'Salon & Beauty Parlour',
    emoji: '💇‍♀️',
    primaryColor: '#e11d48',
    products: [
      { name: 'HD Bridal Makeup Package', price: 14999 },
      { name: 'Hair Spa + Haircut Combo', price: 1499 },
      { name: 'Keratin Smoothness Treatment', price: 4500 },
    ],
    tags: [
      { name: 'Bridal Booking', color: '#e11d48' },
      { name: 'Weekend Slot', color: '#8b5cf6' },
      { name: 'Hair Care', color: '#0284c7' },
      { name: 'VIP Member', color: '#f59e0b' },
    ],
    chatScenarios: [
      {
        inbound: 'Maam Bridal HD Makeup package ka rate kya hai? Next month wedding hai.',
        followUpNote: 'Book bridal makeup trial + ₹14,999 package',
        aiDraft: 'Hello! Hamara HD Bridal Makeup package ₹14,999 hai (saree draping + hairstyling included). Trial ke liye slot book karein? 💄',
        dealValue: 14999,
        stage: 'interested',
        unread: true,
        hoursAgo: 2,
      },
      {
        inbound: 'Aaj sham 5pm Hair Spa + Cut ka slot khali hai kya?',
        reply: 'Yes, 5:15 PM available hai. Combo ₹1,499.',
        followUpNote: 'Confirm 5:15 PM Hair Spa appointment',
        aiDraft: 'Hi! Aaj 5:15 PM ka Hair Spa + Cut slot (₹1,499) aapke naam pe confirm kar dun? ✨',
        dealValue: 1499,
        stage: 'followUp',
        unread: false,
        hoursAgo: 26,
      },
      {
        inbound: 'Keratin treatment ke kitne charges hain aur kitna time lagta hai?',
        followUpNote: 'Share Keratin ₹4,500 details',
        aiDraft: 'Namaste! Keratin treatment ₹4,500 hai (2.5 hours lagte hain, 4-5 months shine rehti hai). Weekend slot dekhein? 💇‍♀️',
        dealValue: 4500,
        stage: 'newLead',
        unread: true,
        hoursAgo: 5,
      },
      {
        inbound: 'Party makeup 3 log ka saath mein discount milega kya?',
        reply: 'Sure, group booking ke liye check karke batate hain.',
        followUpNote: 'Send group party makeup quote ₹7,500',
        aiDraft: 'Hi! 3 logon ka Party Makeup slot Sunday subah available hai. Owner se best quote confirm karke bhejun? 🙏',
        dealValue: 7500,
        stage: 'followUp',
        unread: false,
        hoursAgo: 30,
      },
    ],
    broadcastNames: ['Weekend Glow Combo Offer', 'Bridal Season Early Bird Slots'],
  },
  clinic: {
    type: 'clinic',
    label: 'Clinic & Diagnostics',
    emoji: '🏥',
    primaryColor: '#0284c7',
    products: [
      { name: 'Full Body Health Checkup', price: 1999 },
      { name: 'Dental Scaling & Polish', price: 1200 },
      { name: 'Specialist Consultation', price: 600 },
    ],
    tags: [
      { name: 'Follow-up Due', color: '#0284c7' },
      { name: 'Health Package', color: '#10b981' },
      { name: 'Morning OPD', color: '#f59e0b' },
      { name: 'Lab Report', color: '#6366f1' },
    ],
    chatScenarios: [
      {
        inbound: 'Doctor saab kal subah 10am appointment milegi kya? Mummy ka sugar checkup karwana hai.',
        followUpNote: 'Confirm 10 AM OPD + Full Body Checkup ₹1,999',
        aiDraft: 'Namaste! Kal subah 10:15 AM OPD slot available hai. Fasting Full Body Checkup ₹1,999 mein karwana chahenge? 🩺',
        dealValue: 1999,
        stage: 'interested',
        unread: true,
        hoursAgo: 1,
      },
      {
        inbound: 'Dental cleaning aur scaling ka kitna kharch aayega?',
        reply: 'Dental scaling & polish ₹1,200 hai, 30 mins procedure.',
        followUpNote: 'Follow up for Saturday dental appointment',
        aiDraft: 'Namaste ji! Saturday 11 AM dental scaling (₹1,200) ke liye slot book kar dein? Bilkul painless procedure hai 😊',
        dealValue: 1200,
        stage: 'followUp',
        unread: false,
        hoursAgo: 28,
      },
      {
        inbound: 'OPD timing aur consultation fees kya hai?',
        followUpNote: 'Send clinic timings + ₹600 consultation fee',
        aiDraft: 'Namaste! Clinic timings 9:30 AM – 8:00 PM hain aur consultation fee ₹600 hai. Kaunse din aana chahenge? 🙏',
        dealValue: 600,
        stage: 'newLead',
        unread: true,
        hoursAgo: 4,
      },
      {
        inbound: 'Home blood sample collection available hai kya?',
        reply: 'Haan ji, subah 7am–10am free home collection hai.',
        followUpNote: 'Schedule morning home blood sample pickup',
        aiDraft: 'Namaste! Kal subah 7:30 AM home sample pickup confirm karein? Report WhatsApp pe shaam tak mil jayegi 📄',
        dealValue: 1999,
        stage: 'followUp',
        unread: false,
        hoursAgo: 33,
      },
    ],
    broadcastNames: ['Monthly Diabetes & Health Camp', '6-Month Checkup Reminder'],
  },
  jewellery: {
    type: 'jewellery',
    label: 'Jewellery Showroom',
    emoji: '💍',
    primaryColor: '#b45309',
    products: [
      { name: '22K Gold Kangan Pair', price: 68000 },
      { name: 'Solitaire Diamond Ring', price: 32500 },
      { name: '925 Silver Payal Set', price: 2800 },
    ],
    tags: [
      { name: 'Wedding Buyer', color: '#b45309' },
      { name: 'Diamond', color: '#0284c7' },
      { name: 'VIP Family', color: '#7c3aed' },
      { name: 'Gold Rate Alert', color: '#10b981' },
    ],
    chatScenarios: [
      {
        inbound: 'Bhaiya 22K gold kangan 20gm mein new designs aaye hain kya? Making charges kya hain?',
        followUpNote: 'Share 22K Gold Kangan video + book showroom visit',
        aiDraft: 'Namaste! Naye 22K Hallmark Kangan designs (₹68,000 approx) showroom mein aaye hain. Aaj sham video call pe dikhayein? ✨',
        dealValue: 68000,
        stage: 'interested',
        unread: true,
        hoursAgo: 2,
      },
      {
        inbound: 'Engagement ke liye solitaire diamond ring ₹30k–35k range mein mil jayegi?',
        reply: 'Haan ji, IGI certified solitaire rings ₹32,500 se start hain.',
        followUpNote: 'Confirm showroom visit for diamond ring',
        aiDraft: 'Namaste! ₹32,500 IGI-certified solitaire ring aapke liye side rakhi hai — aaj 5 PM showroom visit karein? 💍',
        dealValue: 32500,
        stage: 'followUp',
        unread: false,
        hoursAgo: 29,
      },
      {
        inbound: 'Pure 925 silver payal gifting ke liye chahiye, rate kya rahega?',
        followUpNote: 'Send silver payal catalogue ₹2,800',
        aiDraft: 'Namaste! 925 Sterling Silver Payal ₹2,800 mein gift box ke saath ready hai. Photos bhejun? 🎁',
        dealValue: 2800,
        stage: 'newLead',
        unread: true,
        hoursAgo: 5,
      },
      {
        inbound: 'Old gold exchange karne pe full value milti hai kya?',
        reply: 'Ji bilkul, 100% karatometer purity value milti hai.',
        followUpNote: 'Follow up on bridal gold exchange appointment',
        aiDraft: 'Namaste ji! Purane gold ki free karatometer checking ke liye kab aa rahe hain? 🙏',
        dealValue: 45000,
        stage: 'followUp',
        unread: false,
        hoursAgo: 35,
      },
    ],
    broadcastNames: ['Akshaya Tritiya & Wedding Gold Preview', 'Today 22K Gold Rate & New Arrivals'],
  },
  gym: {
    type: 'gym',
    label: 'Fitness & Gym',
    emoji: '💪',
    primaryColor: '#dc2626',
    products: [
      { name: 'Annual Transformation Plan', price: 12999 },
      { name: '3-Month Personal Training', price: 7500 },
      { name: 'Couple 6-Month Membership', price: 9999 },
    ],
    tags: [
      { name: 'Trial Pass', color: '#dc2626' },
      { name: 'Weight Loss', color: '#f59e0b' },
      { name: 'Renewal Due', color: '#8b5cf6' },
      { name: 'PT Lead', color: '#10b981' },
    ],
    chatScenarios: [
      {
        inbound: 'Bro annual gym membership ka kya price chal raha hai? Morning 6am open rehta hai?',
        followUpNote: 'Book free trial workout + ₹12,999 annual plan',
        aiDraft: 'Hey! Gym subah 5:30 AM open hota hai aur Annual Transformation Plan ₹12,999 ka hai. Kal subah FREE trial session book karein? 💪',
        dealValue: 12999,
        stage: 'interested',
        unread: true,
        hoursAgo: 2,
      },
      {
        inbound: 'Personal trainer ke saath 3 months ka weight loss plan kitne ka padega?',
        reply: '3-Month Personal Training ₹7,500 hai with diet chart.',
        followUpNote: 'Follow up on PT onboarding slot',
        aiDraft: 'Hi! 3-Month PT + Custom Diet Plan (₹7,500) ke liye kal trainer ke saath assessment rakhein? 🔥',
        dealValue: 7500,
        stage: 'followUp',
        unread: false,
        hoursAgo: 27,
      },
      {
        inbound: 'Couple membership offer hai kya abhi?',
        followUpNote: 'Send Couple 6-month plan ₹9,999',
        aiDraft: 'Hello! Couple 6-Month Membership ₹9,999 mein available hai. Aaj evening tour ke liye aayenge? 🏋️',
        dealValue: 9999,
        stage: 'newLead',
        unread: true,
        hoursAgo: 4,
      },
      {
        inbound: 'Meri membership is Sunday expire ho rahi hai, renewal process kya hai?',
        reply: 'Aap UPI se renew kar sakte hain, zero re-joining fee!',
        followUpNote: 'Send renewal UPI link',
        aiDraft: 'Hi! Sunday se pehle renew karne pe ₹0 re-joining fee lagegi. Renewal link bhej dun? 🙏',
        dealValue: 12999,
        stage: 'followUp',
        unread: false,
        hoursAgo: 31,
      },
    ],
    broadcastNames: ['New Year / Summer Fit Challenge', 'Expiring Membership Renewal Alert'],
  },
  restaurant: {
    type: 'restaurant',
    label: 'Restaurant & Catering',
    emoji: '🍛',
    primaryColor: '#ea580c',
    products: [
      { name: 'Party Catering (25 Pax)', price: 14500 },
      { name: 'Family Biryani Combo', price: 1299 },
      { name: 'Weekend Thali Buffet', price: 799 },
    ],
    tags: [
      { name: 'Catering Lead', color: '#ea580c' },
      { name: 'Table Booking', color: '#10b981' },
      { name: 'Repeat Foodie', color: '#f59e0b' },
      { name: 'Weekend', color: '#6366f1' },
    ],
    chatScenarios: [
      {
        inbound: 'Bhaiya 25 logon ki birthday party catering ka per plate ya package rate kya hoga?',
        followUpNote: 'Send 25-pax party catering menu ₹14,500',
        aiDraft: 'Namaste! 25 Pax Party Catering package ₹14,500 se start hota hai (3 starters, 3 main course, dessert). Menu PDF bhejun? 🍛',
        dealValue: 14500,
        stage: 'interested',
        unread: true,
        hoursAgo: 1,
      },
      {
        inbound: 'Aaj raat 8:30 PM 6 logon ke liye table reserve ho jayegi?',
        reply: 'Ji bilkul, 8:30 PM table available hai!',
        followUpNote: 'Confirm 8:30 PM 6-pax table booking',
        aiDraft: 'Namaste! Aaj raat 8:30 PM 6 logon ki table confirm kar dun? Weekend Special Family Combo ₹1,299 bhi try kar sakte hain! 🍽️',
        dealValue: 2400,
        stage: 'followUp',
        unread: false,
        hoursAgo: 26,
      },
      {
        inbound: 'Home delivery mein Family Biryani Combo ₹1,299 kitne logon ke liye sufficient hai?',
        followUpNote: 'Confirm biryani combo order',
        aiDraft: 'Hi! Family Biryani Combo (₹1,299) 4-5 logon ke liye aaram se kaafi hai with raita & gulab jamun! Order place karein? 🍲',
        dealValue: 1299,
        stage: 'newLead',
        unread: true,
        hoursAgo: 3,
      },
      {
        inbound: 'Jain food option milega kya catering mein?',
        reply: 'Haan ji, alag pure veg Jain counter arrange karte hain.',
        followUpNote: 'Follow up on Jain catering booking',
        aiDraft: 'Namaste ji! Pure Jain menu ke saath event date lock karein? 🙏',
        dealValue: 14500,
        stage: 'followUp',
        unread: false,
        hoursAgo: 30,
      },
    ],
    broadcastNames: ['Weekend Family Buffet Offer', 'House Party Catering Packages'],
  },
  mobile_shop: {
    type: 'mobile_shop',
    label: 'Mobile & Electronics Shop',
    emoji: '📱',
    primaryColor: '#2563eb',
    products: [
      { name: '5G Smartphone (128GB)', price: 24999 },
      { name: 'TWS Wireless Earbuds', price: 2499 },
      { name: 'Tempered Glass + Case', price: 799 },
    ],
    tags: [
      { name: '5G Upgrade', color: '#2563eb' },
      { name: 'EMI Inquiry', color: '#f59e0b' },
      { name: 'Exchange Deal', color: '#10b981' },
      { name: 'Accessories', color: '#6366f1' },
    ],
    chatScenarios: [
      {
        inbound: 'Bhaiya 25k budget mein best 5G phone kaunsa hai? Bajaj EMI pe milega kya?',
        followUpNote: 'Share 5G phone options + zero down payment EMI',
        aiDraft: 'Namaste! ₹24,999 mein 128GB 5G Smartphone ready stock mein hai aur Bajaj/HDFC Zero-Cost EMI available hai. Aaj showroom visit karenge? 📱',
        dealValue: 24999,
        stage: 'interested',
        unread: true,
        hoursAgo: 2,
      },
      {
        inbound: 'Purana Redmi Note 11 exchange mein kitne mein jayega?',
        reply: 'Condition dekh ke approx ₹6,500–7,500 exchange value mil jayegi.',
        followUpNote: 'Schedule phone exchange valuation',
        aiDraft: 'Hello! Aaj sham phone leke shop pe aaiye — instant valuation + naya 5G phone ₹18,000 net mein mil jayega! 🔄',
        dealValue: 18500,
        stage: 'followUp',
        unread: false,
        hoursAgo: 28,
      },
      {
        inbound: 'Original TWS earbuds warranty ke saath ₹2,500 ke andar hai kya?',
        followUpNote: 'Send TWS earbuds ₹2,499 photo',
        aiDraft: 'Hi! 1-Year Brand Warranty wale TWS Earbuds ₹2,499 mein ready hain. Same-day delivery bhejun? 🎧',
        dealValue: 2499,
        stage: 'newLead',
        unread: true,
        hoursAgo: 5,
      },
      {
        inbound: 'Screen replacement 1 din mein ho jayega?',
        reply: 'Haan ji, 2 hours mein original display lag jayega.',
        followUpNote: 'Confirm repair slot for screen replacement',
        aiDraft: 'Namaste! Kal subah 11 AM phone drop kar sakte hain, 2 hours mein ready! 🔧',
        dealValue: 4500,
        stage: 'followUp',
        unread: false,
        hoursAgo: 32,
      },
    ],
    broadcastNames: ['5G Exchange Mela This Weekend', 'No-Cost EMI & Cashback Offers'],
  },
  real_estate: {
    type: 'real_estate',
    label: 'Real Estate & Property',
    emoji: '🏠',
    primaryColor: '#059669',
    products: [
      { name: '2BHK Ready-to-Move Booking', price: 51000 },
      { name: 'Commercial Shop Lease', price: 35000 },
      { name: 'NA Plot Token Amount', price: 21000 },
    ],
    tags: [
      { name: 'Site Visit', color: '#059669' },
      { name: '2BHK Buyer', color: '#2563eb' },
      { name: 'Loan Needed', color: '#f59e0b' },
      { name: 'Hot Investor', color: '#7c3aed' },
    ],
    chatScenarios: [
      {
        inbound: 'Sir 2BHK ready-to-move flat ka carpet area aur total price kya hai? RERA approved hai?',
        followUpNote: 'Send RERA brochure + book Sunday 11 AM site visit',
        aiDraft: 'Namaste! Ji 100% RERA approved 2BHK flats hain (SBI/HDFC loan ready). Booking token ₹51,000 hai. Sunday 11 AM site visit book karein? 🏠',
        dealValue: 51000,
        stage: 'interested',
        unread: true,
        hoursAgo: 2,
      },
      {
        inbound: 'Main road pe ground floor shop rent ke liye chahiye, monthly rent kya hai?',
        reply: 'Main road 450 sq.ft shop ₹35,000/month pe available hai.',
        followUpNote: 'Confirm commercial shop inspection tomorrow',
        aiDraft: 'Namaste ji! Kal 4 PM shop ki chabi leke site dikha dein? Prime corner location hai 🔑',
        dealValue: 35000,
        stage: 'followUp',
        unread: false,
        hoursAgo: 29,
      },
      {
        inbound: 'Highway touch NA plots ka rate per sq.ft kya chal raha hai?',
        followUpNote: 'Share NA plot layout map + ₹21,000 token info',
        aiDraft: 'Hello! NA Plot layout PDF bhej raha hun. Token booking ₹21,000 se plot hold ho jata hai — site visit plan karein? 📍',
        dealValue: 21000,
        stage: 'newLead',
        unread: true,
        hoursAgo: 6,
      },
      {
        inbound: 'Home loan 85% tak approve ho jayega kya?',
        reply: 'Haan ji, hamare SBI & ICICI desk se 85% loan kara dete hain.',
        followUpNote: 'Connect buyer with bank loan desk',
        aiDraft: 'Namaste! Aapka loan eligibility check karne ke liye site visit pe document checklist share karein? 🙏',
        dealValue: 51000,
        stage: 'followUp',
        unread: false,
        hoursAgo: 34,
      },
    ],
    broadcastNames: ['Sunday VIP Site Visit + Zero Stamp Duty', 'New RERA 2BHK Tower Launch'],
  },
  agro: {
    type: 'agro',
    label: 'Agro & Agriculture Inputs',
    emoji: '🌾',
    primaryColor: '#15803d',
    products: [
      { name: 'BT Cotton Seeds (450g pack)', price: 864 },
      { name: 'DAP Fertiliser (50kg bag)', price: 1350 },
      { name: 'Drip Irrigation Kit (1 acre)', price: 32000 },
    ],
    tags: [
      { name: 'Kharif Order', color: '#15803d' },
      { name: 'Cotton Farmer', color: '#ca8a04' },
      { name: 'Credit / Udhaar', color: '#f59e0b' },
      { name: 'Drip Subsidy', color: '#0891b2' },
    ],
    chatScenarios: [
      {
        inbound: 'Seth ji BT cotton seed ka stock hai kya? 10 packet chahiye, kal gaon se aa raha hun.',
        followUpNote: 'Keep 10 packets BT cotton aside + confirm pickup time',
        aiDraft: 'Namaste! BT Cotton Seeds stock mein hain, ₹864 per packet. 10 packet aapke naam se alag rakh dete hain, kal kitne baje aayenge? 🌾',
        dealValue: 8640,
        stage: 'interested',
        unread: true,
        hoursAgo: 2,
      },
      {
        inbound: 'DAP ki 20 bori chahiye, rate kya chal raha hai? Ghar tak delivery hogi?',
        reply: 'Namaste! DAP ₹1,350 per bag hai. 20 bag pe gaon tak tractor delivery free hai.',
        followUpNote: 'Confirm DAP delivery date and village address',
        aiDraft: 'Namaste ji! 20 bori DAP ki delivery kal subah bhej dein? Gaon ka naam aur landmark bata dijiye 🚜',
        dealValue: 27000,
        stage: 'followUp',
        unread: false,
        hoursAgo: 27,
      },
      {
        inbound: '1 acre santra bagicha ke liye drip lagana hai, subsidy milegi kya?',
        followUpNote: 'Send drip kit quote + subsidy document list (7/12, Aadhaar)',
        aiDraft: 'Hello! 1 acre Drip Kit ₹32,000 hai aur sarkari subsidy ke liye 7/12 utara aur Aadhaar chahiye. Quotation PDF bhejun? 💧',
        dealValue: 32000,
        stage: 'newLead',
        unread: true,
        hoursAgo: 5,
      },
      {
        inbound: 'Pichhle mahine ka udhaar ₹6,500 baaki hai, fasal bikne ke baad de dun?',
        reply: 'Ji theek hai, Diwali ke baad tak chalega.',
        followUpNote: 'Remind about ₹6,500 pending after harvest sale',
        aiDraft: 'Namaste ji! Fasal ki bikri ho gayi ho to ₹6,500 UPI se bhej dijiye, receipt turant WhatsApp kar denge 🙏',
        dealValue: 6500,
        stage: 'followUp',
        unread: false,
        hoursAgo: 33,
      },
    ],
    broadcastNames: ['Kharif Seed Stock Arrived', 'Rabi Fertiliser Advance Booking'],
  },
  printing: {
    type: 'printing',
    label: 'Printing & Customisation',
    emoji: '🖨️',
    primaryColor: '#c2410c',
    products: [
      { name: 'Wedding Cards (per 100)', price: 4500 },
      { name: 'Flex Banner 10x4 ft', price: 1200 },
      { name: 'Custom Printed T-shirt', price: 349 },
    ],
    tags: [
      { name: 'Wedding Cards', color: '#db2777' },
      { name: 'Bulk Order', color: '#2563eb' },
      { name: 'Design Approval', color: '#8b5cf6' },
      { name: 'Urgent Delivery', color: '#dc2626' },
    ],
    chatScenarios: [
      {
        inbound: 'Bhaiya shaadi ke card chahiye 300, sample photo bhejo na. Marathi mein print hoga?',
        followUpNote: 'Send 5 wedding card designs + book shop visit',
        aiDraft: 'Namaste! Wedding cards ₹4,500 per 100 se start hote hain, Marathi/Hindi dono mein print karte hain. 5 design photos bhej raha hun 💌',
        dealValue: 13500,
        stage: 'interested',
        unread: true,
        hoursAgo: 1,
      },
      {
        inbound: 'Dukan ka opening hai Sunday ko, 10x4 flex kal tak mil jayega?',
        reply: 'Haan ji, design aaj final ho gaya to kal sham tak ready.',
        followUpNote: 'Get flex design approval today',
        aiDraft: 'Namaste ji! Flex ka design proof bhej diya hai, "OK" reply kar dijiye to print pe daal dete hain 🖨️',
        dealValue: 1200,
        stage: 'followUp',
        unread: false,
        hoursAgo: 26,
      },
      {
        inbound: 'Company ke 50 T-shirt pe logo print karna hai, rate batao',
        followUpNote: 'Share T-shirt sizes chart + bulk rate',
        aiDraft: 'Hello! Logo print T-shirt ₹349 each hai, 50+ pe ₹319. Logo ki file aur size list bhej dijiye 👕',
        dealValue: 15950,
        stage: 'newLead',
        unread: true,
        hoursAgo: 4,
      },
      {
        inbound: 'Mug pe photo print karke birthday tak courier ho jayega? Pune bhejna hai',
        reply: 'Haan ji, 2 din mein courier ho jayega.',
        followUpNote: 'Collect photo + ₹449 advance for photo mug',
        aiDraft: 'Namaste! Photo bhej dijiye aur ₹449 UPI kar dijiye, kal hi print karke Pune courier kar denge ☕',
        dealValue: 449,
        stage: 'followUp',
        unread: false,
        hoursAgo: 31,
      },
    ],
    broadcastNames: ['Wedding Season Card Offer', 'Diwali Corporate Gifting Mugs & T-shirts'],
  },
};

const INDIAN_CONTACTS_POOL = [
  'Priya Deshmukh', 'Aarav Kulkarni', 'Sneha Joshi', 'Rohan Verma', 'Kavita Sharma',
  'Vikram Patel', 'Ananya Nair', 'Manish Tiwari', 'Pooja Agarwal', 'Siddharth Rao',
  'Neha Gupta', 'Arjun Mehta', 'Riya Chatterjee', 'Kunal Bansal', 'Divya Iyer',
  'Tanvi Kapoor', 'Nikhil Jain', 'Swati Mishra', 'Aditya Saxena', 'Meera Krishnan',
  'Rahul Chawla', 'Shreya Sengupta', 'Gaurav Pandey', 'Komal Yadav', 'Varun Malhotra',
  'Pallavi Gokhale', 'Deepak Sinha', 'IshitaBose',
];

function isoAgo(minutes: number): string {
  return new Date(Date.now() - minutes * 60_000).toISOString();
}

function daysFromNow(days: number): string {
  return new Date(Date.now() + days * 24 * 60 * 60_000).toISOString().slice(0, 10);
}

function makeUuid(prefix: string, index: number): string {
  const hex = index.toString(16).padStart(4, '0');
  return `${prefix}-0000-4000-8000-00000000${hex}`;
}

function emojiOf(b: BusinessBlueprint): string {
  return b.emoji;
}

export function createCustomBusinessDemoSeed(
  config: CustomDemoBusinessConfig,
): DemoDatabaseState {
  const base = createDemoSeed();
  const blueprint = BUSINESS_BLUEPRINTS[config.businessType] ?? BUSINESS_BLUEPRINTS.boutique;
  const businessName = config.businessName.trim() || 'Sharma Boutique';
  const ownerName = config.ownerName.trim() || 'Rajesh Sharma';
  const city = config.city.trim() || 'Nagpur';
  const nowIso = new Date().toISOString();

  // 0. Templates must match the chosen business (not the coaching/bakery
  // defaults from the base seed), otherwise the picker looks broken.
  const topProduct = blueprint.products[0];
  const tplBase = { user_id: DEMO_OWNER_ID, account_id: DEMO_ACCOUNT_ID, category: 'Utility', language: 'en', status: 'APPROVED', created_at: nowIso };
  base.message_templates = [
    {
      ...tplBase,
      id: 'dddddddd-dddd-4ddd-8ddd-dddddddddd01',
      name: 'welcome_hinglish',
      header_type: 'text',
      header_content: businessName,
      body_text: `Namaste {{1}} ji! ${businessName} (${city}) mein aapka swagat hai 🙏 Aap kis cheez ke baare mein jaanna chahte hain?`,
      footer_text: 'Reply STOP to opt out',
      sample_values: { body: ['Aarav'] },
      meta_template_id: 'meta_tpl_welcome_01',
    },
    {
      ...tplBase,
      id: 'dddddddd-dddd-4ddd-8ddd-dddddddddd02',
      name: 'offer_details',
      body_text: `Hi {{1}}, ${topProduct.name} ka price ₹{{2}} hai. Details ya booking ke liye reply karein, hum aapki madad karenge. ${emojiOf(blueprint)}`,
      footer_text: `${businessName} · Reply STOP to opt out`,
      sample_values: { body: ['Aarav', String(topProduct.price)] },
      meta_template_id: 'meta_tpl_offer_02',
    },
    {
      ...tplBase,
      id: 'dddddddd-dddd-4ddd-8ddd-dddddddddd03',
      name: 'follow_up_reminder',
      body_text: `Namaste {{1}}, ${businessName} se follow-up: kya aap ${topProduct.name} ke liye ready hain? Koi sawal ho to bataiye 🙏`,
      footer_text: 'Reply STOP to opt out',
      sample_values: { body: ['Aarav'] },
      meta_template_id: 'meta_tpl_followup_03',
    },
    {
      ...tplBase,
      id: 'dddddddd-dddd-4ddd-8ddd-dddddddddd04',
      name: 'payment_reminder_upi',
      body_text: `Hi {{1}}, ₹{{2}} ka payment pending hai. UPI se pay karein: demoshop@okhdfcbank. Thank you! 🙏`,
      footer_text: 'Reply STOP to opt out',
      sample_values: { body: ['Aarav', '5000'] },
      meta_template_id: 'meta_tpl_pay_04',
    },
  ];

  // 1. Update Account & Profiles with custom shop branding
  base.accounts = [
    {
      ...base.accounts[0],
      id: DEMO_ACCOUNT_ID,
      name: businessName,
      primary_color: blueprint.primaryColor,
      logo_url: null,
      whatsapp_display_number: '+91 98230 00108',
      upi_id: 'demoshop@okhdfcbank',
      timezone: 'Asia/Kolkata',
      default_currency: 'INR',
      reply_target_minutes: 5,
      updated_at: nowIso,
    },
  ];

  if (base.profiles[0]) {
    base.profiles[0] = {
      ...base.profiles[0],
      full_name: ownerName,
    };
  }

  // 2. Replace Tags for this business type
  const tags = blueprint.tags.map((t, idx) => ({
    id: makeUuid('55551111', idx + 1),
    account_id: DEMO_ACCOUNT_ID,
    user_id: DEMO_OWNER_ID,
    name: t.name,
    color: t.color,
    created_at: isoAgo(60 * 24 * 5),
  }));
  base.tags = tags;

  // 3. Generate 28 Indian contacts
  const languages = ['Hinglish', 'English', 'Hindi'] as const;
  const stages = ['lead', 'prospect', 'customer', 'repeat', 'lead'] as const;
  const contacts: Record<string, unknown>[] = [];
  const contactTags: Record<string, unknown>[] = [];

  for (let i = 0; i < 28; i++) {
    const contactId = makeUuid('66661111', i + 1);
    const name = INDIAN_CONTACTS_POOL[i] ?? `Customer ${i + 1}`;
    const phone = `+91 98${String(230 + i).padStart(3, '0')} ${String(41000 + i * 137).slice(0, 5)}`;
    const optedIn = i < 26; // 26 opted-in, 2 opted-out for compliance testing
    const createdMinutesAgo = 60 * 24 * (14 - (i % 10)) + i * 15;

    contacts.push({
      id: contactId,
      account_id: DEMO_ACCOUNT_ID,
      user_id: DEMO_OWNER_ID,
      phone,
      phone_normalized: phone.replace(/\D/g, ''),
      name,
      email: `${name.toLowerCase().replace(/[^a-z]/g, '.')}@example.in`,
      company: i % 3 === 0 ? `${city} Local` : null,
      city,
      source: i % 4 === 0 ? 'manual' : i % 5 === 0 ? 'import' : 'whatsapp',
      language: languages[i % languages.length],
      lifecycle_stage: stages[i % stages.length],
      opted_in: optedIn,
      opted_out_at: optedIn ? null : isoAgo(120),
      last_contacted_at: isoAgo(30 + i * 45),
      assigned_agent_id: i % 3 === 0 ? DEMO_OWNER_ID : i % 3 === 1 ? DEMO_ADMIN_ID : DEMO_AGENT_ID,
      avatar_url: null,
      created_at: isoAgo(createdMinutesAgo),
      updated_at: isoAgo(20 + i * 10),
    });

    contactTags.push({
      id: makeUuid('55552222', i + 1),
      contact_id: contactId,
      tag_id: tags[i % tags.length].id,
      created_at: isoAgo(createdMinutesAgo),
    });
  }
  base.contacts = contacts;
  base.contact_tags = contactTags;

  // 4. Generate 18 realistic conversations + messages
  const conversations: Record<string, unknown>[] = [];
  const messages: Record<string, unknown>[] = [];
  let msgCounter = 1;

  for (let i = 0; i < 18; i++) {
    const contact = contacts[i];
    const convId = makeUuid('77771111', i + 1);
    const scenario = blueprint.chatScenarios[i % blueprint.chatScenarios.length];
    const hoursAgo = i < 4 ? scenario.hoursAgo : 2 + i * 3;
    const inboundAt = isoAgo(hoursAgo * 60);
    const hasReply = Boolean(scenario.reply) || i >= 4;
    const replyAt = hasReply ? isoAgo(Math.max(10, hoursAgo * 60 - 15)) : null;
    const isUnread = i < 4 ? Boolean(scenario.unread) : i % 5 === 0;
    const status = i >= 14 ? 'closed' : 'open';

    const replyText =
      scenario.reply ??
      `Namaste ${String(contact.name).split(' ')[0]} ji! ${businessName} (${city}) mein aapka swagat hai. ${blueprint.products[0].name} ₹${blueprint.products[0].price.toLocaleString('en-IN')} mein available hai.`;

    conversations.push({
      id: convId,
      account_id: DEMO_ACCOUNT_ID,
      user_id: DEMO_OWNER_ID,
      contact_id: contact.id,
      status,
      assigned_agent_id: i % 3 === 0 ? DEMO_OWNER_ID : i % 3 === 1 ? DEMO_ADMIN_ID : DEMO_AGENT_ID,
      last_message_text: hasReply && !isUnread ? replyText : scenario.inbound,
      last_message_at: hasReply && !isUnread && replyAt ? replyAt : inboundAt,
      last_inbound_at: inboundAt,
      last_reply_at: replyAt,
      first_inbound_at: inboundAt,
      closed_at: status === 'closed' ? isoAgo(30) : null,
      unread_count: isUnread ? 1 : 0,
      is_archived: false,
      ai_autoreply_disabled: false,
      ai_reply_count: hasReply ? 1 : 0,
      created_at: inboundAt,
      updated_at: inboundAt,
    });

    messages.push({
      id: makeUuid('88881111', msgCounter++),
      conversation_id: convId,
      sender_type: 'customer',
      sender_id: null,
      content_type: 'text',
      content_text: scenario.inbound,
      media_url: null,
      template_name: null,
      message_id: `wamid.custom_${i}_in`,
      status: 'delivered',
      is_internal: false,
      ai_generated: false,
      created_at: inboundAt,
    });

    if (hasReply && replyAt) {
      messages.push({
        id: makeUuid('88881111', msgCounter++),
        conversation_id: convId,
        sender_type: i % 2 === 0 ? 'agent' : 'bot',
        sender_id: i % 2 === 0 ? DEMO_OWNER_ID : null,
        content_type: 'text',
        content_text: replyText,
        media_url: null,
        template_name: null,
        message_id: `wamid.custom_${i}_out`,
        status: 'read',
        is_internal: false,
        ai_generated: i % 2 !== 0,
        created_at: replyAt,
      });
    }
  }
  base.conversations = conversations;
  base.messages = messages;

  // 5. Generate 10 pipeline deals with ₹ values
  const deals: Record<string, unknown>[] = [];
  const dealStages: Array<{ key: keyof typeof DEMO_STAGE_IDS; status: 'open' | 'won' | 'lost' }> = [
    { key: 'interested', status: 'open' },
    { key: 'followUp', status: 'open' },
    { key: 'newLead', status: 'open' },
    { key: 'followUp', status: 'open' },
    { key: 'contacted', status: 'open' },
    { key: 'interested', status: 'open' },
    { key: 'won', status: 'won' },
    { key: 'won', status: 'won' },
    { key: 'followUp', status: 'open' },
    { key: 'lost', status: 'lost' },
  ];

  for (let i = 0; i < 10; i++) {
    const contact = contacts[i];
    const product = blueprint.products[i % blueprint.products.length];
    const scenario = blueprint.chatScenarios[i % blueprint.chatScenarios.length];
    const stageMeta = dealStages[i];
    const dealValue = i < 4 ? scenario.dealValue : product.price;

    deals.push({
      id: makeUuid('99991111', i + 1),
      account_id: DEMO_ACCOUNT_ID,
      user_id: DEMO_OWNER_ID,
      pipeline_id: DEMO_PIPELINE_ID,
      stage_id: DEMO_STAGE_IDS[stageMeta.key],
      contact_id: contact.id,
      conversation_id: conversations[i]?.id ?? null,
      title: `${String(contact.name).split(' ')[0]} — ${product.name}`,
      value: dealValue,
      currency: 'INR',
      notes: scenario.followUpNote,
      expected_close_date: daysFromNow(i % 5),
      next_followup_at: i < 2 ? isoAgo(60 * 28) : isoAgo(-60 * (i + 2)),
      followup_note: scenario.followUpNote,
      status: stageMeta.status,
      closed_at: stageMeta.status === 'won' ? isoAgo(45) : stageMeta.status === 'lost' ? isoAgo(180) : null,
      assigned_to: base.profiles[i % base.profiles.length]?.id ?? null,
      created_at: isoAgo(60 * (24 + i * 6)),
      updated_at: isoAgo(30 + i * 20),
    });
  }
  base.deals = deals;

  // 6. Generate 5 follow-up tasks (2 overdue >24h for "Going Cold ❄️" + 3 active)
  base.follow_up_tasks = [
    {
      id: makeUuid('aaaa1111', 1),
      account_id: DEMO_ACCOUNT_ID,
      contact_id: contacts[1].id,
      deal_id: deals[1].id,
      assigned_to: DEMO_OWNER_ID,
      title: blueprint.chatScenarios[1].followUpNote,
      due_at: isoAgo(60 * 28), // >24h overdue -> Going Cold!
      status: 'open',
      created_by: DEMO_OWNER_ID,
      created_at: isoAgo(60 * 32),
      updated_at: isoAgo(60 * 32),
    },
    {
      id: makeUuid('aaaa1111', 2),
      account_id: DEMO_ACCOUNT_ID,
      contact_id: contacts[3].id,
      deal_id: deals[3].id,
      assigned_to: DEMO_OWNER_ID,
      title: blueprint.chatScenarios[3].followUpNote,
      due_at: isoAgo(60 * 31), // >24h overdue -> Going Cold!
      status: 'open',
      created_by: DEMO_OWNER_ID,
      created_at: isoAgo(60 * 36),
      updated_at: isoAgo(60 * 36),
    },
    {
      id: makeUuid('aaaa1111', 3),
      account_id: DEMO_ACCOUNT_ID,
      contact_id: contacts[0].id,
      deal_id: deals[0].id,
      assigned_to: DEMO_OWNER_ID,
      title: blueprint.chatScenarios[0].followUpNote,
      due_at: isoAgo(45), // due today
      status: 'open',
      created_by: DEMO_OWNER_ID,
      created_at: isoAgo(120),
      updated_at: isoAgo(120),
    },
    {
      id: makeUuid('aaaa1111', 4),
      account_id: DEMO_ACCOUNT_ID,
      contact_id: contacts[2].id,
      deal_id: deals[2].id,
      assigned_to: DEMO_ADMIN_ID,
      title: blueprint.chatScenarios[2].followUpNote,
      due_at: isoAgo(-120),
      status: 'open',
      created_by: DEMO_OWNER_ID,
      created_at: isoAgo(90),
      updated_at: isoAgo(90),
    },
  ];

  // 7. Generate 2 past broadcasts with stats
  const b1Id = makeUuid('bbbb1111', 1);
  const b2Id = makeUuid('bbbb1111', 2);
  base.broadcasts = [
    {
      id: b1Id,
      account_id: DEMO_ACCOUNT_ID,
      user_id: DEMO_OWNER_ID,
      name: blueprint.broadcastNames[0],
      template_name: 'festive_offer_hinglish',
      template_language: 'en',
      template_variables: { business: businessName },
      audience_filter: { opted_in: true },
      scheduled_at: isoAgo(60 * 24),
      status: 'sent',
      total_recipients: 26,
      sent_count: 26,
      delivered_count: 24,
      read_count: 19,
      replied_count: 8,
      failed_count: 2,
      created_at: isoAgo(60 * 25),
      updated_at: isoAgo(60 * 20),
    },
    {
      id: b2Id,
      account_id: DEMO_ACCOUNT_ID,
      user_id: DEMO_OWNER_ID,
      name: blueprint.broadcastNames[1],
      template_name: 'welcome_hindi_hinglish',
      template_language: 'en',
      template_variables: { business: businessName },
      audience_filter: { opted_in: true },
      scheduled_at: isoAgo(60 * 72),
      status: 'sent',
      total_recipients: 20,
      sent_count: 20,
      delivered_count: 19,
      read_count: 15,
      replied_count: 5,
      failed_count: 1,
      created_at: isoAgo(60 * 74),
      updated_at: isoAgo(60 * 70),
    },
  ];

  base.broadcast_recipients = contacts.slice(0, 26).map((c, idx) => ({
    id: makeUuid('cccc1111', idx + 1),
    broadcast_id: b1Id,
    contact_id: c.id,
    status: idx < 8 ? 'replied' : idx < 19 ? 'read' : idx < 24 ? 'delivered' : 'failed',
    sent_at: isoAgo(60 * 24),
    delivered_at: idx < 24 ? isoAgo(60 * 23) : null,
    read_at: idx < 19 ? isoAgo(60 * 22) : null,
    replied_at: idx < 8 ? isoAgo(60 * 20) : null,
    error_message: idx >= 24 ? '131026: Recipient WhatsApp number unreachable' : null,
    whatsapp_message_id: `wamid.b1.${idx}`,
    created_at: isoAgo(60 * 24),
  }));

  // 8. Activity logs
  base.activity_logs = [
    {
      id: makeUuid('dddd1111', 1),
      account_id: DEMO_ACCOUNT_ID,
      actor_user_id: DEMO_OWNER_ID,
      entity_type: 'demo',
      entity_id: DEMO_ACCOUNT_ID,
      action: 'created',
      summary: `Created personalized ${blueprint.label} demo for ${businessName} (${city})`,
      metadata: { businessType: config.businessType, city },
      created_at: nowIso,
    },
    {
      id: makeUuid('dddd1111', 2),
      account_id: DEMO_ACCOUNT_ID,
      actor_user_id: DEMO_OWNER_ID,
      entity_type: 'deal',
      entity_id: deals[6].id,
      action: 'won',
      summary: `Closed deal "${deals[6].title}" worth ₹${Number(deals[6].value).toLocaleString('en-IN')}`,
      metadata: {},
      created_at: isoAgo(45),
    },
  ];

  // Store custom business metadata on the demo state for serverless re-hydration
  (base as Record<string, unknown>).__customBusinessMeta = JSON.stringify(config);

  return withDemoLeadSources(base);
}
