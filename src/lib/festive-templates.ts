export interface FestiveTemplate {
  id: string;
  title: string;
  emoji: string;
  badgeColor: string;
  campaignName: string;
  templateName: string;
  hinglishBody: string;
  imageLabel: string;
}

export const FESTIVE_TEMPLATES: FestiveTemplate[] = [
  {
    id: 'diwali',
    title: 'Diwali',
    emoji: '🪔',
    badgeColor: 'from-amber-500/20 to-orange-500/20 border-amber-500/30',
    campaignName: 'Diwali Dhamaka Sale Offer',
    templateName: 'festive_offer_hinglish',
    hinglishBody:
      'Namaste {{name}} ji! 🪔 Is Diwali par aapke liye special festive collection & VIP priority slots open hain. Aaj hi visit karein ya REPLY karein apna slot book karne ke liye ✨',
    imageLabel: 'Diwali Festive Banner (1200×628)',
  },
  {
    id: 'rakhi',
    title: 'Rakhi',
    emoji: '🧵',
    badgeColor: 'from-pink-500/20 to-rose-500/20 border-pink-500/30',
    campaignName: 'Raksha Bandhan Gift Special',
    templateName: 'festive_offer_hinglish',
    hinglishBody:
      'Namaste {{name}} ji! 🧵 Raksha Bandhan ke liye special gift hampers aur festive outfits ready hain. Pre-book karein aur same-day delivery payein 🎁',
    imageLabel: 'Rakhi Gift Hamper Card',
  },
  {
    id: 'eid',
    title: 'Eid',
    emoji: '🌙',
    badgeColor: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30',
    campaignName: 'Eid Mubarak Collection',
    templateName: 'festive_offer_hinglish',
    hinglishBody:
      'Eid Mubarak {{name}} ji! 🌙 Naye Eid collection aur special festive packages ab live hain. Apna pasandida design/slot hold karne ke liye YES reply karein ✨',
    imageLabel: 'Eid Mubarak Offer Card',
  },
  {
    id: 'new_year',
    title: 'New Year',
    emoji: '🎆',
    badgeColor: 'from-violet-500/20 to-indigo-500/20 border-violet-500/30',
    campaignName: 'New Year Fresh Start Offer',
    templateName: 'festive_offer_hinglish',
    hinglishBody:
      'Happy New Year {{name}} ji! 🎆 Naye saal ki shuruat karein hamare New Year VIP offer ke saath. Limited slots available — aaj hi book karein! 🚀',
    imageLabel: 'New Year Celebration Card',
  },
  {
    id: 'wedding_season',
    title: 'Wedding Season',
    emoji: '💐',
    badgeColor: 'from-fuchsia-500/20 to-pink-500/20 border-fuchsia-500/30',
    campaignName: 'Wedding Season Royal Collection',
    templateName: 'festive_offer_hinglish',
    hinglishBody:
      'Namaste {{name}} ji! 💐 Shadi season ke liye Bridal & Family special collection aa gayi hai. Private trial/consultation book karne ke liye reply karein 👑',
    imageLabel: 'Wedding Season Lookbook',
  },
  {
    id: 'admission_open',
    title: 'Admission Open',
    emoji: '🎓',
    badgeColor: 'from-blue-500/20 to-cyan-500/20 border-blue-500/30',
    campaignName: 'New Batch Admission Open',
    templateName: 'welcome_hindi_hinglish',
    hinglishBody:
      'Namaste {{name}} ji! 🎓 Naye batch ke Admissions open ho gaye hain. Free demo class aur scholarship details ke liye aaj hi REPLY karein 📚',
    imageLabel: 'Admission Open Poster',
  },
  {
    id: 'end_of_season',
    title: 'End of Season Sale',
    emoji: '🏷️',
    badgeColor: 'from-red-500/20 to-orange-500/20 border-red-500/30',
    campaignName: 'End of Season Clearance',
    templateName: 'festive_offer_hinglish',
    hinglishBody:
      'Namaste {{name}} ji! 🏷️ End of Season Sale shuru ho gayi hai — best-selling items sirf limited stock mein bache hain. Catalogue dekhne ke liye YES bhejein 🔥',
    imageLabel: 'End of Season Sale Banner',
  },
];

export function getDaysUntilNextDiwali(): number {
  const now = new Date();
  // Upcoming Diwali dates (approx Kartik Amavasya)
  const candidates = [
    new Date('2026-11-08T00:00:00+05:30'),
    new Date('2027-10-29T00:00:00+05:30'),
    new Date('2028-10-17T00:00:00+05:30'),
  ];
  const next = candidates.find((d) => d.getTime() > now.getTime()) ?? candidates[candidates.length - 1];
  return Math.max(1, Math.ceil((next.getTime() - now.getTime()) / (24 * 60 * 60 * 1000)));
}
