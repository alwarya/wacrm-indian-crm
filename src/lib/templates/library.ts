import type { TemplateButton } from '@/types';

/**
 * Ready-made WhatsApp templates for Indian small businesses.
 * Written in Hinglish (Roman script) so the owner can send them as-is.
 * Every template still goes through Meta approval like any other.
 */
export type LibraryIndustry =
  | 'general'
  | 'coaching'
  | 'food'
  | 'fashion'
  | 'clinic'
  | 'realestate'
  | 'salon';

export interface LibraryTemplate {
  id: string;
  industry: LibraryIndustry;
  title: string;
  /** Meta template name: lowercase, digits, underscores. */
  name: string;
  category: 'Marketing' | 'Utility';
  body: string;
  samples: string[];
  footer?: string;
  buttons?: TemplateButton[];
  popular?: boolean;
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

const STOP = 'Reply STOP to opt out';

export const TEMPLATE_LIBRARY: LibraryTemplate[] = [
  {
    id: 'g-welcome',
    industry: 'general',
    title: 'Welcome new customer',
    name: 'welcome_new_customer',
    category: 'Utility',
    body: 'Namaste {{1}} ji! Humein message karne ke liye shukriya 🙏 Aap kis cheez ke baare mein jaanna chahte hain?',
    samples: ['Aarav'],
    footer: STOP,
    popular: true,
  },
  {
    id: 'g-payment',
    industry: 'general',
    title: 'Payment reminder (UPI)',
    name: 'payment_reminder_upi',
    category: 'Utility',
    body: 'Hi {{1}}, aapka ₹{{2}} ka payment pending hai. UPI se bhej dein: {{3}}. Payment ke baad screenshot share kar dijiye 🙏',
    samples: ['Aarav', '1500', 'shop@upi'],
    footer: STOP,
    popular: true,
  },
  {
    id: 'g-festival',
    industry: 'general',
    title: 'Festival offer',
    name: 'festival_offer',
    category: 'Marketing',
    body: '{{1}} ki shubhkamnayein! 🪔 Is festival par {{2}} par special offer: {{3}}. Order ya details ke liye reply karein.',
    samples: ['Diwali', 'sabhi products', '10% off'],
    footer: STOP,
    buttons: [{ type: 'QUICK_REPLY', text: 'Mujhe details chahiye' }],
    popular: true,
  },
  {
    id: 'g-thanks',
    industry: 'general',
    title: 'Thank you after purchase',
    name: 'thank_you_purchase',
    category: 'Utility',
    body: 'Dhanyavaad {{1}} ji! Aapka order/payment mil gaya ✅ Koi bhi sawal ho to is chat mein poochh sakte hain.',
    samples: ['Aarav'],
    footer: STOP,
  },
  {
    id: 'c-demo',
    industry: 'coaching',
    title: 'Free demo class invite',
    name: 'free_demo_class',
    category: 'Marketing',
    body: 'Hi {{1}}, {{2}} ki free demo class {{3}} ko hai 📚 Seat confirm karne ke liye reply karein.',
    samples: ['Aarav', 'Class 10 Maths', 'Sunday 5 PM'],
    footer: STOP,
    buttons: [{ type: 'QUICK_REPLY', text: 'Seat book karein' }],
    popular: true,
  },
  {
    id: 'c-fee',
    industry: 'coaching',
    title: 'Fee reminder',
    name: 'fee_reminder',
    category: 'Utility',
    body: 'Namaste {{1}} ji, {{2}} ki ₹{{3}} fees {{4}} tak due hai. Payment karne ke baad humein bata dijiye 🙏',
    samples: ['Sharma', 'Aarav', '3000', '10th'],
    footer: STOP,
  },
  {
    id: 'c-result',
    industry: 'coaching',
    title: 'Test result update',
    name: 'test_result_update',
    category: 'Utility',
    body: 'Hi {{1}} ji, {{2}} ka test result aa gaya hai. Score: {{3}}. Detail feedback ke liye reply karein.',
    samples: ['Sharma', 'Aarav', '82/100'],
    footer: STOP,
  },
  {
    id: 'f-order',
    industry: 'food',
    title: 'Order confirmation',
    name: 'order_confirmation_food',
    category: 'Utility',
    body: 'Hi {{1}}, aapka order confirm ho gaya ✅ {{2}} — ₹{{3}}. Delivery/pickup: {{4}}. Dhanyavaad! 🎂',
    samples: ['Aarav', 'Chocolate cake 1kg', '900', 'Kal 5 PM'],
    footer: STOP,
    popular: true,
  },
  {
    id: 'f-menu',
    industry: 'food',
    title: "Today's special",
    name: 'todays_special',
    category: 'Marketing',
    body: 'Aaj ka special 🍰 {{1}} sirf ₹{{2}} mein! Order karne ke liye reply karein. Limited stock.',
    samples: ['Mawa cake', '450'],
    footer: STOP,
    buttons: [{ type: 'QUICK_REPLY', text: 'Order karna hai' }],
  },
  {
    id: 'f-birthday',
    industry: 'food',
    title: 'Birthday cake reminder',
    name: 'birthday_cake_reminder',
    category: 'Marketing',
    body: 'Hi {{1}}, {{2}} ka birthday aa raha hai 🎉 Custom cake ke liye abhi order karein, hum time par deliver karenge.',
    samples: ['Aarav', 'Riya'],
    footer: STOP,
  },
  {
    id: 'b-new',
    industry: 'fashion',
    title: 'New collection',
    name: 'new_collection',
    category: 'Marketing',
    body: 'Hi {{1}}, hamara naya {{2}} collection aa gaya hai 👗 Photos dekhne ke liye reply karein.',
    samples: ['Aarav', 'wedding'],
    footer: STOP,
    buttons: [{ type: 'QUICK_REPLY', text: 'Photos bhejiye' }],
    popular: true,
  },
  {
    id: 'b-ready',
    industry: 'fashion',
    title: 'Stitching ready',
    name: 'stitching_ready',
    category: 'Utility',
    body: 'Namaste {{1}} ji, aapka {{2}} ready hai ✅ Shop se pick up kar sakte hain. Balance: ₹{{3}}.',
    samples: ['Sharma', 'blouse', '800'],
    footer: STOP,
  },
  {
    id: 'cl-appt',
    industry: 'clinic',
    title: 'Appointment reminder',
    name: 'appointment_reminder',
    category: 'Utility',
    body: 'Namaste {{1}} ji, kal {{2}} baje Dr. {{3}} ke saath aapka appointment hai. Confirm karne ke liye reply karein 🙏',
    samples: ['Sharma', '5 PM', 'Patil'],
    footer: STOP,
    buttons: [
      { type: 'QUICK_REPLY', text: 'Confirm' },
      { type: 'QUICK_REPLY', text: 'Reschedule' },
    ],
    popular: true,
  },
  {
    id: 'cl-followup',
    industry: 'clinic',
    title: 'Follow-up visit',
    name: 'followup_visit',
    category: 'Utility',
    body: 'Hi {{1}} ji, aapka follow-up check-up {{2}} ko due hai. Time book karne ke liye reply karein.',
    samples: ['Sharma', 'Monday'],
    footer: STOP,
  },
  {
    id: 'r-visit',
    industry: 'realestate',
    title: 'Site visit invite',
    name: 'site_visit_invite',
    category: 'Marketing',
    body: 'Namaste {{1}} ji, {{2}} ka site visit {{3}} ko arrange kar sakte hain 🏠 Aapko kaunsa time suit karega?',
    samples: ['Gupta', 'Green Heights', 'Saturday'],
    footer: STOP,
    buttons: [{ type: 'QUICK_REPLY', text: 'Visit book karein' }],
    popular: true,
  },
  {
    id: 'r-price',
    industry: 'realestate',
    title: 'Property details',
    name: 'property_details',
    category: 'Marketing',
    body: 'Hi {{1}}, {{2}} — {{3}}, price ₹{{4}}. Brochure aur location ke liye reply karein.',
    samples: ['Gupta', 'Green Heights', '2 BHK, Pune', '55 lakh'],
    footer: STOP,
  },
  {
    id: 's-appt',
    industry: 'salon',
    title: 'Booking confirmation',
    name: 'salon_booking_confirmation',
    category: 'Utility',
    body: 'Hi {{1}}, aapki {{2}} ki booking {{3}} ke liye confirm hai ✅ Time par aaiye, hum intezaar karenge 💇',
    samples: ['Aarav', 'haircut', 'Sunday 4 PM'],
    footer: STOP,
    popular: true,
  },
  {
    id: 's-offer',
    industry: 'salon',
    title: 'We miss you offer',
    name: 'salon_we_miss_you',
    category: 'Marketing',
    body: 'Hi {{1}}, kaafi time se aap nahi aaye 💇 Is hafte {{2}} par {{3}} off. Book karne ke liye reply karein.',
    samples: ['Aarav', 'facial', '20%'],
    footer: STOP,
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
