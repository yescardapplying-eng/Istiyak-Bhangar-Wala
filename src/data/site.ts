export const SITE = {
  name: 'Istiyak Bhangar Wala',
  tagline: 'Residential Scrap Buyer in Mumbai',
  phoneDisplay: '+91 90291 13843',
  phoneHref: 'tel:+919029113843',
  whatsappNumber: '919029113843',
  email: 'istiyakbhangarwala@gmail.com',
  emailHref: 'mailto:istiyakbhangarwala@gmail.com',
  locationShort: 'Near 2 Taki, Sandhurst Road, Byculla, Mumbai',
  locationFull: 'Near 2 Taki, Sandhurst Road, Byculla, Mumbai, Maharashtra, India',
  serviceRadius: 'Up to 5 km around Near 2 Taki, Sandhurst Road, Byculla, Mumbai',
  copyrightYear: 2026,
  copyrightText: '© 2026 Istiyak Bhangar Wala. All Rights Reserved.',
  logoMain: '/images/istiyak-bhangar-wala-logo.png',
  logoAlt: 'Istiyak Bhangar Wala — Residential Scrap Buyer in Byculla, Mumbai',
  emblem: '/images/istiyak-bhangar-wala-emblem.jpg',
  mapQueryDefault: '2 Taki, Sandhurst Road, Byculla, Mumbai, Maharashtra',
  mapEmbedDefault:
    'https://www.google.com/maps?q=Do+Tanki,+Sandhurst+Road,+Byculla,+Mumbai,+Maharashtra&output=embed',
  mapDirectionsDefault:
    'https://www.google.com/maps/search/?api=1&query=Do+Tanki,+Sandhurst+Road,+Byculla,+Mumbai,+Maharashtra',
};

export function whatsappLink(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  general:
    'Hello Istiyak Bhangar Wala, I want to sell my household scrap. Please share the details.',
  prices:
    'Hello Istiyak Bhangar Wala, I want to ask about your current residential scrap buying prices.',
  material: (name: string) =>
    `Hello Istiyak Bhangar Wala, I want to sell ${name.toLowerCase()}. Please share your current buying price.`,
  service: (name: string) =>
    `Hello Istiyak Bhangar Wala, I want to enquire about ${name.toLowerCase()} in Mumbai. Please share the details.`,
  location: (area: string) =>
    `Hello Istiyak Bhangar Wala, I want to sell household scrap in ${area}. Please confirm collection availability.`,
};

export interface FAQItem {
  question: string;
  answer: string;
}
