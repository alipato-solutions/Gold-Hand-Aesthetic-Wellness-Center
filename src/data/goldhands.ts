export const businessInfo = {
  name: 'Gold Hands',
  subtitle: 'AESTHETIC & WELLNESS CENTER',
  branch: 'Angeles Branch',
  tagline: 'Gold Hands is a Skin Care and Beauty Wellness Spa that is powered by the latest technology.',
  heroIntro:
    'In our Angeles City sanctuary, we unite advanced aesthetic technology with serene wellness rituals — delivering visible radiance and restorative calm at thoughtful, accessible packages.',
  quote: "Be good to your skin. You'll wear it everyday for the rest of your life.",
  address: 'Unit 102 Doña Ponciana Bldg., Rizal St., San Nicolas, Angeles City, Pampanga 2009',
  shortAddress: 'Unit 102 Doña Ponciana Bldg., Rizal St., San Nicolas, Angeles City',
  phoneDisplay: '+63 938 172 0774',
  phoneRaw: '639381720774',
  email: 'goldhandsangelesbranch@gmail.com',
  hours: 'Open Daily · 10:00 AM – 9:00 PM',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61582274843974',
  tiktokHandle: '@goldhandsangelesbranch',
  ratingText: '100% Recommend',
  followers: '8.5K+ Community',
  payments: ['GCash', 'Maya', 'QRPh', 'Visa', 'Mastercard', 'BDO', 'BPI', 'UnionBank', 'SeaBank'],
  sisterBranches: [
    {
      name: 'Dau Main Branch',
      address: 'Stall C, Ariola Bldg. 1, McArthur Highway, Lakandula, Dau, Mabalacat',
      phone: '0951 431 2426',
    },
    {
      name: 'Mabiga Branch',
      address: 'Pineda Building 44, Mabiga, Mabalacat, Pampanga',
      phone: '0953 284 4244',
    },
  ],
};

export const featuredPillars = [
  {
    title: 'Facials & Lasers',
    description:
      'Restorative skin care from Deeply Cleanse and Oxy Gold Facials to Carbon Pico Laser and Duo Laser acne & brightening treatments.',
    image: '/images/service-facial.jpg',
    imagePosition: 'object-center',
    anchor: '#menu',
    tab: 'facials',
  },
  {
    title: 'Nail Care & Spa Rituals',
    description:
      'Unwind with signature gel manicures, therapeutic full-body massages, soothing body scrubs, and glowing Gluta IV wellness drips.',
    image: '/images/fb/nails-showcase.jpg',
    imagePosition: 'object-top',
    anchor: '#menu',
    tab: 'wellness',
  },
  {
    title: 'HIFU & Contouring',
    description:
      'Non-invasive 12D & 22D Max HIFU lifting, Lemon Bottle sculpting, Exilis, and Emsculpt tailored for firmer, visibly lifted contours.',
    image: '/images/service-hifu-clean.jpg',
    imagePosition: 'object-center',
    anchor: '#menu',
    tab: 'slimming',
  },
];

export const choose7Tiers = [
  {
    points: 'Considered as 1 Service',
    items: [
      'Microdermabrasion Face',
      'Face RF',
      'Facial Mask',
      'Galvanic Vitamin C Infusion',
      'PDT Light Mask',
      'Eyebag Minimizer',
      'Regular Manicure / Pedicure',
      'Hand or Foot Paraffin',
      'UA Micro / Skin Rejuv',
      'Ear Candling & Threading',
    ],
  },
  {
    points: 'Considered as 2 Services',
    items: [
      'Deeply Cleanse (Pricking)',
      'Foot Massage',
      'Lipo Cavitation',
      'Radio Frequency (Body)',
      'Lipo Laser',
      'Gel Manicure / Gel Pedicure',
      'Underarm Waxing',
      'Lashlift Firming',
      'Eyebrows Lamination',
      'Emsculpt',
    ],
  },
  {
    points: 'Considered as 3 Services',
    items: [
      'Body Scrub',
      'Gluta IV Push with Vitamin C',
      'Carbon Laser (Face or Underarm)',
      'Diode Hair Removal (Underarm)',
    ],
  },
  {
    points: 'Considered as 4 Services',
    items: ['Brazilian Wax', 'Exilis Face', 'BB Glow', '1 Hour Body Massage'],
  },
];

export interface ServiceItem {
  name: string;
  detail?: string;
  price: string;
  packagePrice?: string;
  tag?: string;
}

export interface ServiceCategory {
  id: string;
  label: string;
  subtitle: string;
  items: ServiceItem[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'facials',
    label: 'Facials & Lasers',
    subtitle: 'Medical-grade facial rejuvenation, acne clearing, and pigment brightening.',
    items: [
      {
        name: 'Duo Laser Acne + Pimple Marks / Whitening',
        detail: 'Facial · Microdermabrasion · Galvanic Infusion · Carbon Laser · Pico Sure Laser · Cryo',
        price: '₱1,299',
        packagePrice: '5+1 Free: ₱6,495 · 10+3 Free: ₱12,999',
        tag: 'Bestseller',
      },
      {
        name: 'Gold Hands Signature Facial',
        detail: 'Complete signature cleansing, renewal, and glow protocol',
        price: '₱1,299',
        packagePrice: '5+1 Free: ₱6,495',
      },
      {
        name: 'Carbon Laser / Carbon Facial',
        detail: 'Pore refining, oil control & instant radiance',
        price: '₱999',
        packagePrice: '6 Sessions: ₱5,000 · Anniversary 10+5: ₱4,499',
      },
      {
        name: 'Hydra Carbon Facial',
        detail: 'Deep hydro-exfoliation paired with Carbon Laser rejuvenation',
        price: '₱1,300',
        packagePrice: '5+1 Free: ₱6,499',
      },
      {
        name: 'Melasma Whitening Treatment',
        detail: 'Pico Laser Face · Skin Rejuv · Microdermabrasion · Gold Mask · Galvanic Whitening',
        price: '₱999',
        packagePrice: 'Regular ₱1,300 · 5+1 Free: ₱6,500',
        tag: 'Promo',
      },
      {
        name: 'Oxy Gold Facial',
        detail: 'Oxygenating luxury radiance facial for luminous hydration',
        price: '₱1,500',
        packagePrice: '5+1 Free: ₱7,500',
      },
      {
        name: 'Vampire Facial Treatment',
        detail: 'Collagen-stimulating renewal therapy for smoother skin texture',
        price: '₱1,300',
        packagePrice: '5+1 Free: ₱6,000',
      },
      {
        name: 'Ageless / Hydra Facial',
        detail: 'Plumping hydration & gentle resurfacing',
        price: '₱900',
        packagePrice: '5+1 Free: ₱4,500',
      },
      {
        name: 'Deeply Cleanse with Mask',
        detail: 'Classic purifying facial extraction & calming mask',
        price: '₱450',
        packagePrice: '5+1 Free: ₱2,250',
      },
    ],
  },
  {
    id: 'slimming',
    label: 'HIFU & Contouring',
    subtitle: 'Non-surgical lifting, facial V-line definition, and targeted body sculpting.',
    items: [
      {
        name: 'HIFU 12D Lifting (Anniversary Promo)',
        detail: 'Non-invasive ultrasound lifting & skin tightening',
        price: '₱1,999',
        tag: 'Promo',
      },
      {
        name: 'HIFU 12D MPT with Exilis (Unlimited Shots)',
        detail: 'Dual-modality lifting & collagen tightening for face and jawline',
        price: '₱2,999',
        tag: 'Popular',
      },
      {
        name: 'Super Lift Contour',
        detail: 'Lemon Bottle Face + Exilis Face + HIFU 12D or 22D Max',
        price: '₱4,999',
      },
      {
        name: 'Hugis Bigas Contour',
        detail: 'Meso V-Line + Jawtox for a refined, slimmer lower face',
        price: '₱3,999',
      },
      {
        name: 'Lemon Bottle (Face & Body Ampoule)',
        detail: 'Targeted fat-dissolving solution with Free Exilis',
        price: '₱2,999',
        packagePrice: '5 Sessions: ₱14,000',
      },
      {
        name: 'Lemon Bottle + Emsculpt + Exilis Body',
        detail: 'Triple-action body sculpting & muscle toning protocol',
        price: '₱3,500',
        packagePrice: '5+1 Free: ₱17,000',
      },
      {
        name: 'Barbie Arms Slimming',
        detail: 'Targeted arm contouring treatment',
        price: '₱2,888',
      },
      {
        name: 'Muscle Fats Treatment',
        detail: 'Mesolipo + Radio Frequency + Emsculpt',
        price: '₱1,600',
        packagePrice: '5+1 Free: ₱8,000 · 10+2 Free: ₱16,000',
      },
      {
        name: 'RF, Exilis & Emsculpt A La Carte',
        detail: 'Face RF ₱400 · Body RF / Lipo Cavitation ₱500 · Emsculpt ₱600 · Exilis Face ₱700 / Body ₱800',
        price: 'From ₱400',
        packagePrice: '5+1 Packages available',
      },
    ],
  },
  {
    id: 'wellness',
    label: 'Massage, Spa & IV',
    subtitle: 'Holistic relaxation, signature body therapies, and glowing IV wellness drips.',
    items: [
      {
        name: '1 Hour Whole Body Massage',
        detail: 'Swedish or Dry Massage tailored to melt away stress',
        price: '₱450',
      },
      {
        name: 'Gold Hands Signature / Therapeutic / Ventosa Massage',
        detail: 'Deep restorative tension relief with warm aromatic oils',
        price: '₱699',
        tag: 'Signature',
      },
      {
        name: 'Hot Lava Stone Massage',
        detail: 'Heated volcanic stones for deep muscular serenity',
        price: '₱999',
      },
      {
        name: 'Body Scrub + 1 Hour Massage',
        detail: 'Full-body exfoliation followed by restorative massage',
        price: '₱999',
      },
      {
        name: 'Classic Manicure + Pedicure + Footspa + Light Massage',
        detail: 'Complete hand & foot pampering ritual',
        price: '₱650',
      },
      {
        name: 'Gluta IV Push with Vitamin C',
        detail: 'Brightening antioxidant push (Also available with Collagen or Placenta)',
        price: '₱500',
        packagePrice: '5+1 Free: ₱2,500 · Anniversary 10+5: ₱4,999',
      },
      {
        name: 'Gold Hands Signature IV Push',
        detail: 'Enhanced luminosity & cellular glow blend',
        price: '₱999',
        packagePrice: '5+1 Free: ₱5,000',
      },
      {
        name: 'Signature Gluta Drip Menu (12 Tiers)',
        detail: 'From Rapunzel (₱799) & Barbie (₱999) to Celebrity & Cinderella 1200ml (₱3,000)',
        price: 'From ₱799',
        packagePrice: '5+1 & 10+2 Packages available',
      },
    ],
  },
  {
    id: 'hair',
    label: 'Diode, Wax & Warts',
    subtitle: 'Painless diode laser hair reduction, gentle waxing, and cautery clearing.',
    items: [
      {
        name: 'Diode Laser Hair Removal — Underarms',
        detail: 'Smooth, painless laser hair reduction',
        price: '₱800',
        packagePrice: '5+1 Free: ₱4,000 · 10+2 Free: ₱8,000',
        tag: 'Popular',
      },
      {
        name: 'Diode Laser — Upper Lip / Face',
        detail: 'Precision facial hair reduction',
        price: '₱499 – ₱700',
        packagePrice: '5+1 Free: ₱2,500 – ₱3,500',
      },
      {
        name: 'Diode Laser — Arms, Legs & Brazilian',
        detail: 'Half Arms ₱800 · Full Arms ₱1,000 · Full Legs ₱1,100 · Brazilian ₱800',
        price: 'From ₱800',
        packagePrice: '5+1 & 10+2 Packages available',
      },
      {
        name: 'Gentle Waxing Services',
        detail: 'Upperlip ₱250 · Underarm ₱300 · Brazilian ₱700 · Full Legs ₱1,100 · Whole Body ₱6,000',
        price: 'From ₱250',
      },
      {
        name: 'Unlimited Warts Removal (Cautery)',
        detail: 'Face Only ₱1,000 · Neck Only ₱1,000 · Face & Neck ₱1,500',
        price: 'From ₱1,000',
      },
      {
        name: 'Filiform Warts / Skin Tag & Milia Clearing',
        detail: 'Milia (20 pcs) ₱1,000 · Filiform Face & Neck ₱3,000',
        price: 'From ₱1,000',
      },
    ],
  },
  {
    id: 'vip',
    label: 'VIP & Bridal',
    subtitle: 'Unlimited annual glow memberships, Buy 1 Take 1 deals, and private bridal spa parties.',
    items: [
      {
        name: 'Anniversary VIP Unlimited (6 Months)',
        detail: 'Gluta Push · Pico Laser · Skin Rejuv · Radio Frequency',
        price: '₱15,000',
        tag: '6 Months',
      },
      {
        name: 'VIP Unlimited Glow (6 Months)',
        detail: 'Gluta Drip · HIFU Face · Exilis Face/Body · Pico Laser Face',
        price: '₱19,999',
        tag: '6 Months',
      },
      {
        name: 'VIP Gold Unlimited (1 Year)',
        detail: 'Microdermabrasion · Carbon Pico Laser · Gold Drip & more',
        price: '₱25,000',
        tag: '1 Year',
      },
      {
        name: 'VIP Premium Unlimited (1 Year)',
        detail: 'Gluta Drip · HIFU Face · Emsculpt · Exilis Face · Pico Laser Face',
        price: '₱39,999',
        tag: 'Best Value',
      },
      {
        name: 'Bridal Shower Spa Packages (8 Pax)',
        detail: 'Private lounge setup with Footspa, Manicure, Pedicure, Facial Mask, Diamond Peel & Gluta Drip',
        price: '₱15,200 – ₱23,200',
        tag: 'Group Event',
      },
      {
        name: 'Buy 1 Take 1 Beauty Deals',
        detail: 'Face & Neck RF ₱600 · Deeply Cleanse w/ Diamond Peel ₱700 · Exilift Face ₱800 · IV Drip ₱1,500',
        price: 'From ₱500',
      },
    ],
  },
];

export const galleryItems = [
  {
    image: '/images/fb/hifu-results.jpg',
    fit: 'contain',
    label: 'Visible Lift',
    title: '22D Max HIFU Real Result',
    caption: 'Non-invasive lifting & smoother jawline contours.',
  },
  {
    image: '/images/fb/nails-showcase.jpg',
    fit: 'cover',
    label: 'Nail Artistry',
    title: 'Signature Gel Manicure',
    caption: 'Polished elegance crafted in our Angeles studio.',
  },
  {
    image: '/images/fb/lemon-bottle-results.jpg',
    fit: 'contain',
    label: 'Body Contouring',
    title: 'Lemon Bottle Sculpting',
    caption: 'Targeted arm slimming with real client progress.',
  },
  {
    image: '/images/fb/lobby-chandelier.jpg',
    fit: 'cover',
    label: 'Our Sanctuary',
    title: 'Angeles City Clinic Lobby',
    caption: 'Warm chandelier lighting & welcoming reception.',
  },
  {
    image: '/images/fb/bridal-lounge.jpg',
    fit: 'cover',
    label: 'Private Events',
    title: 'Bridal Shower Spa Lounge',
    caption: 'Celebrate unforgettable spa moments with your circle.',
  },
  {
    image: '/images/fb/team-sofa.jpg',
    fit: 'cover',
    label: 'Our People',
    title: '1st Anniversary Care Team',
    caption: 'Warm, accommodating aestheticians celebrating over a year of glowing clients.',
  },
];

export const reviews = [
  {
    name: 'Lorz Pin',
    date: 'Verified Facebook Review',
    quote:
      'Good, affordable and satisfying service. Will definitely come again. Thank you, Gold Hands!',
  },
  {
    name: 'Jasol Cutiongco',
    date: 'Verified Facebook Review',
    quote:
      'Good service and very accommodating team! Felt well taken care of from start to finish.',
  },
  {
    name: 'Hatra Ramirez Serrano',
    date: 'Verified Facebook Review',
    quote:
      'Nice and very clean clinic, and the staff are so warm and kind. Truly relaxing atmosphere.',
  },
  {
    name: 'Rhen-rhen Rodriguez Dayrit',
    date: 'Verified Facebook Review',
    quote:
      'The staff are so gentle and accommodating — genuinely recommended for self-care in Angeles City.',
  },
];
