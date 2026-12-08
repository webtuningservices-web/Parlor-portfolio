export const STUDIO_IMAGES = {
  heroPortrait: '/src/assets/images/hero_beauty_portrait_1796744014452.jpg',
  transformBefore: '/src/assets/images/transform_before_face_1796744020305.jpg',
  transformAfter: '/src/assets/images/transform_after_face_1796744016022.jpg',
  galleryBridal: '/src/assets/images/gallery_bridal_glam_1796744020615.jpg',
  galleryBrushes: '/src/assets/images/gallery_makeup_brushes_1796744020323.jpg',
  galleryEyes: '/src/assets/images/gallery_editorial_eyes_1796744023576.jpg',
} as const;

export type ServiceCategory = 'Bridal Glam' | 'Party Makeup' | 'Skin Rituals' | 'Editorial';

export interface HeroPillar {
  id: string;
  title: ServiceCategory;
  subtitle: string;
  iconKey: 'bridal' | 'party' | 'skin';
  defaultServiceId: string;
}

export interface StudioService {
  id: string;
  category: ServiceCategory;
  name: string;
  tagline: string;
  description: string;
  durationMin: number;
  price: number;
  finishNote: string;
  includes: string[];
  featured?: boolean;
  image: string;
}

export interface TransformationPreset {
  id: string;
  label: string;
  title: string;
  duration: string;
  artist: string;
  summary: string;
  beforeImage: string;
  afterImage: string;
  beforeFilter?: string;
  afterFilter?: string;
  beforeObjectClass?: string;
  afterObjectClass?: string;
  keyProducts: string[];
  serviceId: string;
}

export interface GalleryLook {
  id: string;
  title: string;
  category: 'Bridal' | 'Evening Glam' | 'Skin Rituals' | 'Atelier';
  artist: string;
  duration: string;
  image: string;
  imagePosition?: string;
  description: string;
  keyProducts: string[];
  serviceId: string;
}

export interface MasterArtist {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  bio: string;
  initials: string;
}

export interface Testimonial {
  id: string;
  name: string;
  occasion: string;
  quote: string;
  outcome: string;
  rating: number;
  serviceName: string;
  avatarImage: string;
}

export const HERO_PILLARS: HeroPillar[] = [
  {
    id: 'pillar-bridal',
    title: 'Bridal Glam',
    subtitle: 'For your special day',
    iconKey: 'bridal',
    defaultServiceId: 'svc-bridal-couture',
  },
  {
    id: 'pillar-party',
    title: 'Party Makeup',
    subtitle: 'Be the spotlight',
    iconKey: 'party',
    defaultServiceId: 'svc-velvet-evening',
  },
  {
    id: 'pillar-skin',
    title: 'Skin Rituals',
    subtitle: 'Glow from within',
    iconKey: 'skin',
    defaultServiceId: 'svc-rose-quartz-glass',
  },
];

export const STUDIO_SERVICES: StudioService[] = [
  {
    id: 'svc-bridal-couture',
    category: 'Bridal Glam',
    name: 'Couture Bridal Suite',
    tagline: 'Luminous 16-hour complexion engineered for daylight and flash photography',
    description:
      'Includes an initial skin-barrier prep facial, custom-blended silk foundation, individual silk lash layering, romantic hair styling, and a touch-up lip veil.',
    durationMin: 150,
    price: 420,
    finishNote: 'Satin Dewy · Waterproof',
    includes: ['Private consultation & trial notes', 'Hydro-silk skin prep', 'Custom individual lashes', 'Veil & hairpin placement'],
    featured: true,
    image: STUDIO_IMAGES.galleryBridal,
  },
  {
    id: 'svc-bridal-reception',
    category: 'Bridal Glam',
    name: 'Reception & Sangeet Glam',
    tagline: 'Sculpted candlelit dimension with rose-bronze eye depth',
    description:
      'Designed for evening celebrations under warm chandeliers. Soft smoked liner, warm champagne lid shimmer, sculpted cheekbones, and velvet rose lips.',
    durationMin: 110,
    price: 295,
    finishNote: 'Velvet Shimmer · 14h Wear',
    includes: ['Eye-contour artistry', 'Custom silk lashes', 'Hair restyling & setting'],
    image: STUDIO_IMAGES.heroPortrait,
  },
  {
    id: 'svc-velvet-evening',
    category: 'Party Makeup',
    name: 'Velvet Evening Artistry',
    tagline: 'Effortless red-carpet radiance tailored to your gown and lighting',
    description:
      'Our signature evening look balances breathable, luminous skin with soft rose-copper lid shading, feathered brows, and a plush satin lip.',
    durationMin: 75,
    price: 185,
    finishNote: 'Soft-Focus Glow · Breathable',
    includes: ['Botanical cryo-prep', 'Rose-gold eye shading', 'Individual lash accents'],
    featured: true,
    image: STUDIO_IMAGES.transformAfter,
  },
  {
    id: 'svc-cocktail-soft-glam',
    category: 'Party Makeup',
    name: 'Candlelight Soft Glam',
    tagline: 'Monochromatic blush tones with sculpted glass-skin cheekbones',
    description:
      'Ultra-refined cream textures layered seamlessly into skin for dinners, engagements, and gallery nights where less looks unmistakably luxurious.',
    durationMin: 60,
    price: 150,
    finishNote: 'Glass Skin · Cream-Only',
    includes: ['Lymphatic prep massage', 'Cream blush draping', 'Feathered brow lamination look'],
    image: STUDIO_IMAGES.galleryEyes,
  },
  {
    id: 'svc-rose-quartz-glass',
    category: 'Skin Rituals',
    name: 'Rose Quartz Glass-Skin Ritual',
    tagline: 'Deep botanical hydration and sculptural lymphatic lift before any event',
    description:
      'Cold-pressed rosehip elixirs, gentle enzyme resurfacing, ultrasonic hydration infusion, and chilled rose-quartz sculpting for immediate mirror-like translucency.',
    durationMin: 75,
    price: 210,
    finishNote: 'Zero Downtime · Instant Plump',
    includes: ['Enzyme micro-polish', 'Rose-quartz lymphatic sculpt', 'Peptide cryo-mask'],
    featured: true,
    image: STUDIO_IMAGES.galleryBrushes,
  },
  {
    id: 'svc-editorial-campaign',
    category: 'Editorial',
    name: 'Editorial & Portrait Session',
    tagline: 'Camera-calibrated artistry for magazine shoots, branding, and film',
    description:
      'Crafted under studio strobe inspection to preserve authentic skin texture while amplifying eye expression, bone structure, and editorial color harmony.',
    durationMin: 90,
    price: 260,
    finishNote: 'HD Camera Ready · True Texture',
    includes: ['Lighting test calibration', 'Bespoke pigment mixing', 'On-set touch-up kit'],
    image: STUDIO_IMAGES.galleryEyes,
  },
];

export const TRANSFORMATION_PRESETS: TransformationPreset[] = [
  {
    id: 'preset-rose-glam',
    label: 'Signature Rose Glam',
    title: 'Bare Skin to Luminous Rose-Gold',
    duration: '75 min session',
    artist: 'Aanya Verma',
    summary:
      'Skin-first barrier hydration followed by micro-sheer complexion evening, feathered brow sculpting, champagne-rose shimmer lids, and a muted velvet lip.',
    beforeImage: STUDIO_IMAGES.transformBefore,
    afterImage: STUDIO_IMAGES.transformAfter,
    beforeObjectClass: 'object-center scale-[1.03] translate-y-[2%]',
    afterObjectClass: 'object-center scale-[1.03] -translate-y-[1.5%]',
    keyProducts: ['Botanical Rosehip Primer', 'Silk Second-Skin Tint', 'Champagne Velvet Lid Foil'],
    serviceId: 'svc-velvet-evening',
  },
  {
    id: 'preset-glass-ritual',
    label: 'Glass-Skin Prep',
    title: 'Pre-Makeup Botanical Glow Calibration',
    duration: '60 min ritual',
    artist: 'Maya Lin',
    summary:
      'See how deep cellular hydration, warm rose-copper eye toning, and micro-diffused highlight revive tired skin without heavy powder masking.',
    beforeImage: STUDIO_IMAGES.galleryEyes,
    afterImage: STUDIO_IMAGES.galleryEyes,
    beforeFilter: 'saturate(0.45) contrast(0.92) brightness(0.93) sepia(0.08)',
    afterFilter: 'saturate(1.08) contrast(1.04) brightness(1.03)',
    beforeObjectClass: 'object-center',
    afterObjectClass: 'object-center',
    keyProducts: ['Chilled Rose-Quartz Roller', 'Hyaluronic Dew Ampoule', 'Rose-Copper Cream Shadow'],
    serviceId: 'svc-rose-quartz-glass',
  },
  {
    id: 'preset-bridal-warmth',
    label: 'Bridal Golden Hour',
    title: 'Natural Tone to Candlelit Bridal Radiance',
    duration: '150 min suite',
    artist: 'Elena Rostova',
    summary:
      'Warm bronze-champagne eye architecture and luminous cheek draping engineered to stay effortlessly supple from morning vows through midnight dancing.',
    beforeImage: STUDIO_IMAGES.galleryBridal,
    afterImage: STUDIO_IMAGES.galleryBridal,
    beforeFilter: 'saturate(0.38) contrast(0.9) brightness(0.92)',
    afterFilter: 'saturate(1.1) contrast(1.05) brightness(1.03)',
    beforeObjectClass: 'object-center',
    afterObjectClass: 'object-center',
    keyProducts: ['Waterproof Silk Serum Base', 'Warm Bronze Shimmer Veil', 'Satin Mauve Lip Stain'],
    serviceId: 'svc-bridal-couture',
  },
];

export const GALLERY_LOOKS: GalleryLook[] = [
  {
    id: 'look-golden-bride',
    title: 'Golden Botanical Bridal',
    category: 'Bridal',
    artist: 'Elena Rostova',
    duration: '150 min',
    image: STUDIO_IMAGES.galleryBridal,
    description:
      'Soft textured chignon pinned with gilded blossoms paired with warm champagne lids, lit-from-within cheekbones, and a whisper-soft rose petal lip.',
    keyProducts: ['Silk Serum Foundation', 'Warm Bronze Foil', 'Petal Satin Lip Veil'],
    serviceId: 'svc-bridal-couture',
  },
  {
    id: 'look-artisan-tools',
    title: 'Atelier Ritual & Botanicals',
    category: 'Atelier',
    artist: 'Maya Lin',
    duration: '75 min',
    image: STUDIO_IMAGES.galleryBrushes,
    description:
      'Every appointment begins with hand-sanitized Japanese natural-bristle brushes, cold-pressed rosehip oil, and dermatologically tested pigments.',
    keyProducts: ['Cold-Pressed Rosehip Elixir', 'Embossed Velvet Blush', 'Mahogany Artisanal Brushes'],
    serviceId: 'svc-rose-quartz-glass',
  },
  {
    id: 'look-copper-silk',
    title: 'Rose-Copper Glass Eye',
    category: 'Skin Rituals',
    artist: 'Aanya Verma',
    duration: '60 min',
    image: STUDIO_IMAGES.galleryEyes,
    description:
      'Dewy mirror-skin finish paired with hand-blended copper and champagne shimmer, microscopic tight-lining, and natural lifted lashes.',
    keyProducts: ['Peptide Dew Serum', 'Copper Silk Eye Cream', 'Clear Brow Sculpt Gel'],
    serviceId: 'svc-cocktail-soft-glam',
  },
  {
    id: 'look-velvet-spotlight',
    title: 'Velvet Rose Spotlight',
    category: 'Evening Glam',
    artist: 'Aanya Verma',
    duration: '90 min',
    image: STUDIO_IMAGES.heroPortrait,
    imagePosition: 'object-[75%_25%]',
    description:
      'Our signature campaign look: dimensional plum-rose shimmer across the lid, sculpted soft-focus skin, and a luminous satin rosewood lip.',
    keyProducts: ['Plum-Rose Pigment Trio', 'Luminous Sculpting Stick', 'Rosewood Satin Lipstick'],
    serviceId: 'svc-bridal-reception',
  },
  {
    id: 'look-symmetrical-glam',
    title: 'Champagne Editorial Glam',
    category: 'Evening Glam',
    artist: 'Elena Rostova',
    duration: '75 min',
    image: STUDIO_IMAGES.transformAfter,
    description:
      'Balanced, camera-ready symmetry with fluttery individual lash clusters, sunlit cheek warmth, and a softly blurred dusty-rose lip contour.',
    keyProducts: ['Champagne Shimmer Veil', 'Individual Silk Lashes', 'Dusty-Rose Velvet Lip'],
    serviceId: 'svc-velvet-evening',
  },
];

export const MASTER_ARTISTS: MasterArtist[] = [
  {
    id: 'artist-aanya',
    name: 'Aanya Verma',
    role: 'Founder & Creative Director',
    specialty: 'Editorial Glow & Soft-Focus Glam',
    experience: '11 years · Milan & New York',
    bio: 'Known for preserving real skin luminosity under high-definition cameras, Aanya leads Éclat’s signature rose-gold aesthetic.',
    initials: 'AV',
  },
  {
    id: 'artist-elena',
    name: 'Elena Rostova',
    role: 'Lead Bridal Artist',
    specialty: 'Couture Bridal & Long-Wear Artistry',
    experience: '9 years · 340+ Brides',
    bio: 'Specializes in climate-resilient, whisper-light bridal looks that photograph timelessly from sunlit ceremonies to midnight receptions.',
    initials: 'ER',
  },
  {
    id: 'artist-maya',
    name: 'Maya Lin',
    role: 'Holistic Skin Ritualist',
    specialty: 'Lymphatic Sculpting & Glass Skin',
    experience: '8 years · Seoul & SoHo',
    bio: 'Combines botanical infusions with chilled quartz sculpting so makeup glides onto calm, deeply hydrated skin.',
    initials: 'ML',
  },
];

export const CLIENT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-sarah',
    name: 'Sarah Khan',
    occasion: 'Autumn Wedding Bride · SoHo Atelier',
    quote:
      'Éclat made me feel like the best version of myself. My skin looked effortlessly luminous for fourteen straight hours without a single heavy layer.',
    outcome: 'Zero touch-ups needed from ceremony through midnight reception',
    rating: 5,
    serviceName: 'Couture Bridal Suite',
    avatarImage: STUDIO_IMAGES.galleryBridal,
  },
  {
    id: 'test-claire',
    name: 'Claire Beaumont',
    occasion: 'Art Gallery Gala · Creative Producer',
    quote:
      'Every artist listens before picking up a brush. The rose-copper eye and glass-skin prep felt like a calming spa ritual rather than a rushed makeup chair.',
    outcome: 'Booked 45-minute skin prep + evening look before a 400-guest gala',
    rating: 5,
    serviceName: 'Velvet Evening Artistry',
    avatarImage: STUDIO_IMAGES.galleryEyes,
  },
  {
    id: 'test-meera',
    name: 'Meera Kapoor',
    occasion: 'Editorial Portrait Shoot · Architect',
    quote:
      'Under unforgiving studio strobes, my freckles still breathed through while every feature looked quietly refined. Truly artistry, never a mask.',
    outcome: 'Camera-ready complexion approved on first test frame',
    rating: 5,
    serviceName: 'Editorial & Portrait Session',
    avatarImage: STUDIO_IMAGES.transformAfter,
  },
];

export const AVAILABLE_TIME_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '1:00 PM',
  '2:30 PM',
  '4:00 PM',
  '5:30 PM',
  '7:00 PM',
];
