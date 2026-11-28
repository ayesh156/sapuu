import { env } from './env';

export const siteConfig = {
  brandName: 'Sapuu Jewellery',
  atelierName: 'Onelka Jewellery',
  legalName: 'Onelka Jewellery Designs',
  showroomHeading: 'Makandura, Matara Showroom',
  address: 'Matara, Makandura, Sri Lanka, 81070',
  shortLocation: 'Matara, Sri Lanka',
  phoneDisplay: '+94 77 040 0789',
  phoneHref: 'tel:+94770400789',
  whatsappNumber: env.whatsappNumber,
  email: 'onelkajewellery95@gmail.com',
  emailHref: 'mailto:onelkajewellery95@gmail.com',
  hours: {
    weekdays: 'Monday – Saturday: 9:30 AM – 6:30 PM',
    sunday: 'Sunday: By Private Appointment',
  },
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Makandura,%20Matara,%20Sri%20Lanka%2081070&t=&z=14&ie=UTF8&iwloc=&output=embed',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Makandura,+Matara,+Sri+Lanka+81070',
} as const;
