export type SupportedLang = 'en' | 'hi';

export type ToolPageSlug =
  | 'remove-white-background'
  | 'transparent-png-maker'
  | 'passport-photo-blue'
  | 'blur-background'
  | 'bulk-background-remover'
  | 'ecommerce-background-remover'
  | 'logo-background-remover'
  | 'car-background-remover'
  | 'signature-background-remover';

export interface ToolLandingPageData {
  slug: ToolPageSlug;
  title: string;
  metaDescription: string;
  badge: string;
  h1: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  presetBg?: string;
  highlights: { title: string; desc: string }[];
  ctaLabel: string;
  isVipBatch?: boolean;
}

export type StaticPageKey =
  | 'features'
  | 'pricing'
  | 'blog'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms';

export const STATIC_PAGE_SEO: Record<StaticPageKey, { title: string; metaDescription: string }> = {
  features: {
    title: 'Studio Features & HD Precision – Tveezal BG',
    metaDescription:
      'Explore Tveezal BG studio features: hairline cutouts, Pure White catalog fills, Passport Blue backdrops, DSLR blur, shadows, and 10-image batch mode.'
  },
  pricing: {
    title: 'VIP Pricing Plans (Zero Auto-Debit) – Tveezal BG',
    metaDescription:
      'Compare Tveezal BG VIP Basic, Plus, and Pro passes starting at ₹69/month ($1.49). Unlock up to 5,000 HD cutouts, 10-photo batch mode, and Telegram Bot sync.'
  },
  blog: {
    title: 'Guides, Tutorials & Cutout Tips – Tveezal BG',
    metaDescription:
      'Read practical guides on clean transparent PNG cutouts, e-commerce white studio listings, hair edge separation, and fast batch workflows on Tveezal BG.'
  },
  about: {
    title: 'About Tveezal BG – Browser & Telegram Studio',
    metaDescription:
      'Learn how Tveezal BG helps online sellers, photo studios, and creators export 100% Original HD cutouts across web browsers and @TveezalBgBot on Telegram.'
  },
  contact: {
    title: 'Contact Support & Partnerships – Tveezal BG',
    metaDescription:
      'Message the Tveezal BG support team for help with VIP passes, Telegram credit syncing, feedback, or business sponsorships—24-hour email response guaranteed.'
  },
  privacy: {
    title: 'Privacy Policy & Auto-Delete – Tveezal BG',
    metaDescription:
      'Read Tveezal BG zero-retention privacy commitments. Uploaded photos process over encrypted connections and are cleared automatically without server storage.'
  },
  terms: {
    title: 'Terms & Conditions – Tveezal BG Studio',
    metaDescription:
      'Review Tveezal BG terms covering daily free credits, one-time zero-auto-debit VIP passes, full user image copyright ownership, and fair usage rules.'
  }
};

export const TOOL_LANDING_PAGES: Record<ToolPageSlug, ToolLandingPageData> = {
  'remove-white-background': {
    slug: 'remove-white-background',
    title: 'Remove White Background Online – Tveezal BG',
    metaDescription:
      'Strip plain white backdrops from logos, signatures, and products in seconds. Download crisp transparent PNG cutouts in 100% Original HD free on Tveezal BG.',
    badge: 'Transparent Cutout Tool',
    h1: 'Remove White Background From Any Image in HD',
    subtitle:
      'Turn solid white studio shots, logos, icons, and scanned signatures into clean transparent PNG overlays in seconds—keeping full original sharpness.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.31.28_PM_794dfd9c.webp',
    imageAlt: 'Transparent brand mark with white background removed on Tveezal BG',
    highlights: [
      {
        title: 'Clean Logo & Icon Alpha Channels',
        desc: 'Strip chalky white boxes around emblems, stickers, and graphics without jagged pixels.'
      },
      {
        title: 'Ready for Canva, Figma & Slides',
        desc: 'Export a crisp PNG file that drops cleanly over dark themes, hero banners, and posters.'
      },
      {
        title: '100% Original Resolution',
        desc: 'No forced downscaling on free downloads—even intricate text stays razor sharp.'
      }
    ],
    ctaLabel: 'Upload Image to Make Transparent'
  },
  'transparent-png-maker': {
    slug: 'transparent-png-maker',
    title: 'Transparent PNG Maker in Full HD – Tveezal BG',
    metaDescription:
      'Turn any JPG or WEBP snapshot into a clean transparent PNG online without sign-up. Keep sharp hair edges and original full-HD clarity free on Tveezal BG.',
    badge: 'Lossless PNG Export',
    h1: 'Free Transparent PNG Maker in 100% Original HD',
    subtitle:
      'Isolate people, glass bottles, pets, and products onto a clean alpha canvas with zero watermarks and zero sign-up.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.03.23_PM_d4c83fb9.webp',
    imageAlt: 'Transparent PNG perfume bottle cutout on checkerboard backdrop',
    highlights: [
      {
        title: 'Zero Sign-Up Required',
        desc: 'Start immediately in Chrome, Safari, or mobile browser with 5 free HD cutouts daily.'
      },
      {
        title: 'Glass, Fur & Hair Precision',
        desc: 'Automatic edge separation preserves translucent glassware and wispy strands cleanly.'
      },
      {
        title: 'Reusable Asset Workflow',
        desc: 'Cut out your subject once and layer it endlessly across thumbnails and flyers.'
      }
    ],
    ctaLabel: 'Create Transparent PNG Now'
  },
  'passport-photo-blue': {
    slug: 'passport-photo-blue',
    title: 'Passport Blue & White ID Photo Maker – Tveezal BG',
    metaDescription:
      'Swap cluttered selfie walls for official Passport Blue or Pure White ID backgrounds in seconds. Print-ready full-HD portrait cutouts online on Tveezal BG.',
    badge: 'Passport & Visa Studio',
    h1: 'Instant Passport Blue & White ID Photo Backgrounds',
    subtitle:
      'Replace busy home or room walls behind any portrait with uniform Passport Blue (#0066CC) or Pure White (#FFFFFF) in one click.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.05.50_PM_01fc86e0.webp',
    imageAlt: 'Portrait cutout ready for Passport Blue and Pure White ID background',
    presetBg: '#0066CC',
    highlights: [
      {
        title: 'One-Click Passport Blue & White',
        desc: 'Switch instantly between compliant visa white (#FFFFFF) and official ID blue (#0066CC).'
      },
      {
        title: 'Natural Hair & Eyeglass Edges',
        desc: 'Preserves collar lines, spectacles, and hair contours without artificial sticker edges.'
      },
      {
        title: 'Print-Ready Original Sharpness',
        desc: 'Keeps full source camera pixels intact for crisp studio photo printing.'
      }
    ],
    ctaLabel: 'Upload Portrait for ID Photo'
  },
  'blur-background': {
    slug: 'blur-background',
    title: 'DSLR Background Blur Photo Tool – Tveezal BG',
    metaDescription:
      'Add natural DSLR background blur behind portraits and products right in your browser. Adjust blur intensity and drop shadows free in 100% HD on Tveezal BG.',
    badge: 'Studio Depth & Blur',
    h1: 'Add Natural DSLR Background Blur Online',
    subtitle:
      'Keep your foreground subject pin-sharp while softening distracting scenes or adding grounded drop shadows inside the Studio Editor.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.01.50_PM_1227ebe8.webp',
    imageAlt: 'Portrait with background separation and DSLR blur controls',
    highlights: [
      {
        title: 'Adjustable Blur Slider',
        desc: 'Dial background softness smoothly from subtle portrait depth up to 20px bokeh.'
      },
      {
        title: 'Realistic Drop Shadow Toggle',
        desc: 'Give studio products and headshots natural depth so cutouts never look flat.'
      },
      {
        title: 'Instant Browser Preview',
        desc: 'Hold to compare original vs. studio edit before saving in 100% Original HD.'
      }
    ],
    ctaLabel: 'Open Studio Blur Editor'
  },
  'bulk-background-remover': {
    slug: 'bulk-background-remover',
    title: 'Bulk Background Remover (10 Images) – Tveezal BG',
    metaDescription:
      'Clean up to 10 e-commerce product or portrait photos at once in 100% Original HD. Fast VIP batch processing starting at ₹69/month with zero auto-debit.',
    badge: '10-Image Batch Mode',
    h1: 'Remove Backgrounds in Bulk — Up to 10 Photos at Once',
    subtitle:
      'Stop editing store inventory one file at a time. Batch-process 10 product or portrait images together in 100% Original HD with any VIP plan.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.03.23_PM_d4c83fb9.webp',
    imageAlt: 'Bulk product background removal showcase for online stores',
    highlights: [
      {
        title: '10-Photo Simultaneous Queue',
        desc: 'Select up to 10 JPG, PNG, or WEBP files at once and clean an entire collection fast.'
      },
      {
        title: 'Zero Auto-Debit VIP Plans',
        desc: 'Unlock batch processing from ₹69/month ($1.49) as a transparent one-time pass.'
      },
      {
        title: 'Web + Telegram Bot Sync',
        desc: 'Use your active VIP quota seamlessly across our browser studio and @TveezalBgBot.'
      }
    ],
    ctaLabel: 'Upload Images in Batch (VIP)',
    isVipBatch: true
  },
  'ecommerce-background-remover': {
    slug: 'ecommerce-background-remover',
    title: 'E-Commerce Product Cutout Studio – Tveezal BG',
    metaDescription:
      'Create pure white #FFFFFF catalog photos for Amazon, Flipkart, Meesho, and Shopify in one click. Sharp packaging details in 100% Original HD on Tveezal BG.',
    badge: 'Marketplace Catalog Ready',
    h1: 'E-Commerce Product Background Remover in HD',
    subtitle:
      'Strip messy tabletops from footwear, electronics, cosmetics, and apparel photos and switch to crisp Pure White (#FFFFFF) in one click.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.03.23_PM_d4c83fb9.webp',
    imageAlt: 'Clean e-commerce product cutout for marketplace catalogs',
    presetBg: '#FFFFFF',
    highlights: [
      {
        title: 'Marketplace Pure White (#FFFFFF)',
        desc: 'Meets strict Amazon, Flipkart, Meesho, and Shopify primary listing photo standards.'
      },
      {
        title: 'Crisp Packaging & Label Text',
        desc: 'Retains 100% source resolution so small ingredients, barcodes, and stitching stay legible.'
      },
      {
        title: 'Optional Ground Drop Shadow',
        desc: 'Add soft studio depth under bottles, shoes, and gadgets without reshoots.'
      }
    ],
    ctaLabel: 'Upload Product Photo'
  },
  'logo-background-remover': {
    slug: 'logo-background-remover',
    title: 'Logo Background Remover Online HD – Tveezal BG',
    metaDescription:
      'Make brand logos, icons, and badges transparent in seconds without jagged edges. Export lossless PNG overlays ready for websites and flyers on Tveezal BG.',
    badge: 'Brand & Logo Cutouts',
    h1: 'Make Any Logo Background Transparent Online',
    subtitle:
      'Convert flat JPG logos and scanned emblems into clean transparent PNG files you can overlay onto headers, invoices, merchandise, and videos.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_5.31.28_PM_794dfd9c.webp',
    imageAlt: 'Brand logo cleanly separated onto transparent checkerboard canvas',
    highlights: [
      {
        title: 'Clean Edges Around Typography',
        desc: 'Removes solid boxes cleanly while keeping geometric curves and letterforms intact.'
      },
      {
        title: 'Instant Brand Color Preview',
        desc: 'Test how your transparent emblem looks against dark, yellow, or custom brand colors.'
      },
      {
        title: 'Lossless PNG Download',
        desc: 'Saves crisp alpha transparency ready for Canva, Shopify, and print layouts.'
      }
    ],
    ctaLabel: 'Upload Your Logo'
  },
  'car-background-remover': {
    slug: 'car-background-remover',
    title: 'Car & Vehicle Background Remover – Tveezal BG',
    metaDescription:
      'Isolate cars, bikes, and dealership inventory from crowded parking lots instantly. Keep metallic paint shine and clean wheels in 100% HD with Tveezal BG.',
    badge: 'Automotive Showroom Cutouts',
    h1: 'Car & Vehicle Background Remover for Dealerships',
    subtitle:
      'Remove cluttered streets and parking lots from vehicle photos while preserving glossy bodywork, alloy rims, and window glass.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_4.48.43_PM_756aec38.webp',
    imageAlt: 'Red sports car before and after transparent background removal',
    highlights: [
      {
        title: 'Clean Wheel & Tire Separation',
        desc: 'Detects curved fenders, mirrors, and spokes accurately against asphalt or street clutter.'
      },
      {
        title: 'Consistent Showroom Listings',
        desc: 'Place every car or motorcycle on uniform white, charcoal, or custom dealer backdrops.'
      },
      {
        title: '10-Car VIP Batch Mode',
        desc: 'Upload multiple inventory angles in one batch for fast classified marketplace publishing.'
      }
    ],
    ctaLabel: 'Upload Vehicle Photo'
  },
  'signature-background-remover': {
    slug: 'signature-background-remover',
    title: 'Digital Signature Background Remover – Tveezal BG',
    metaDescription:
      'Turn scanned ink signatures on lined or white paper into crisp transparent PNGs in seconds. Clean contrast for PDFs, invoices, and official forms on Tveezal BG.',
    badge: 'Handwritten Signature Tool',
    h1: 'Extract Handwritten Signatures Onto Transparent PNG',
    subtitle:
      'Capture a quick phone snap of your ink signature on paper, remove the paper backdrop cleanly, and sign PDFs or documents digitally.',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-06_at_4.48.43_PM__1__509bc17f.webp',
    imageAlt: 'Clean object and fine detail background extraction showcase',
    highlights: [
      {
        title: 'Paper & Shadow Removal',
        desc: 'Eliminates uneven gray phone shadows around pen ink while keeping strokes sharp.'
      },
      {
        title: 'Ready for PDFs & Invoices',
        desc: 'Drop the transparent PNG signature directly onto contracts, certificates, and forms.'
      },
      {
        title: 'Private Auto-Deleted Workflow',
        desc: 'Files are processed securely and cleared automatically—nothing is stored.'
      }
    ],
    ctaLabel: 'Upload Signature Photo'
  }
};

export interface HomeTranslation {
  htmlLang: 'en' | 'hi';
  pageTitle: string;
  metaDescription: string;
  heroBadge: string;
  heroH1: string;
  heroSubtitle: string;
  dropHint: string;
  uploadBtn: string;
  telegramReward: string;
  originalLabel: string;
  removedLabel: string;
  sampleHeading: string;
  trustItems: { label: string; highlight?: boolean }[];
  categoryHeading: string;
  categorySub: string;
  categoryTabs: { id: 'people' | 'products' | 'cars' | 'objects' | 'logos'; label: string }[];
  row1Title: string;
  row1Body: string;
  row2Title: string;
  row2BodyBeforeLink: string;
  row2LinkText: string;
  row2BodyAfterLink: string;
  row3Title: string;
  row3Body: string;
  row3Apply: string;
  row4Title: string;
  row4BodyBeforeLink: string;
  row4BodyAfterLink: string;
  stepsHeading: string;
  steps: { title: string; desc: string }[];
  whyHeading: string;
  whySub: string;
  whyBody: string;
  useCasesHeading: string;
  useCasesSub: string;
  useCases: { slug: ToolPageSlug; title: string; desc: string; tag: string }[];
  altHeading: string;
  altSub: string;
  altPoints: { title: string; desc: string }[];
  altCta: string;
  bulkHeading: string;
  bulkBody: string;
  bulkBtn: string;
  testimonialsHeading: string;
  testimonialsSub: string;
  testimonials: { name: string; role: string; quote: string }[];
  faqHeading: string;
  faqSub: string;
  faqs: { q: string; a: string }[];
  exploreHeading: string;
  exploreLinks: { label: string; href: string }[];
}

export const HOME_CONTENT: Record<SupportedLang, HomeTranslation> = {
  en: {
    htmlLang: 'en',
    pageTitle: 'Tveezal BG – Free HD Background Remover Online',
    metaDescription:
      'Remove photo backgrounds free in 100% Original HD with Tveezal BG. No signup needed—export transparent PNGs, white catalog shots, or passport photos fast.',
    heroBadge: '100% Original HD • Zero Watermarks • Web & Telegram',
    heroH1: 'Remove Image Backgrounds Free in 100% Original HD',
    heroSubtitle:
      'Turn any portrait, product shot, car, or logo into a crisp transparent PNG or studio-ready white and blue backdrop right in your browser—no account needed.',
    dropHint: 'Drag a photo here or paste with',
    uploadBtn: 'Upload image',
    telegramReward: 'Join @EMOTCH Telegram Channel (+2 Credits)',
    originalLabel: 'Original',
    removedLabel: 'Background Removed',
    sampleHeading: 'Or test instantly with a sample photo:',
    trustItems: [
      { label: 'No signup' },
      { label: 'Free HD download' },
      { label: 'Photos auto-deleted' },
      { label: '125,400+ cutouts processed (sample stat)', highlight: true }
    ],
    categoryHeading: 'One Cutout Studio. Built for Every Subject.',
    categorySub:
      'Isolate people, marketplace products, vehicles, objects, and brand marks automatically at full original clarity.',
    categoryTabs: [
      { id: 'people', label: 'People' },
      { id: 'products', label: 'Products' },
      { id: 'cars', label: 'Cars' },
      { id: 'objects', label: 'Objects' },
      { id: 'logos', label: 'Logos' }
    ],
    row1Title: 'Clean edge separation in one click',
    row1Body:
      'Strip cluttered rooms or outdoor scenes away from your subject in seconds without manual brushing. Tveezal BG traces delicate strands of flyaway hair, pet fur, spectacles, and metallic edges cleanly with zero color halos.',
    row2Title: 'Save ready-to-layer transparent PNGs',
    row2BodyBeforeLink: 'Export your isolated cutout as a lossless ',
    row2LinkText: 'transparent PNG',
    row2BodyAfterLink:
      ' ready to drop onto any poster, thumbnail, or online store banner. Cut out a product or portrait once and reuse that clean asset across every campaign without blurry borders.',
    row3Title: 'Switch backdrops inside the Studio Editor',
    row3Body:
      'Move beyond plain transparency in seconds—apply Pure White (#FFFFFF) for Amazon and Flipkart catalogs, official Passport Blue (#0066CC) for IDs, custom hex colors, subtle DSLR lens blur, or grounded drop shadows.',
    row3Apply: 'Apply',
    row4Title: 'Work seamlessly across browser and Telegram',
    row4BodyBeforeLink:
      'Edit right inside Chrome or Safari on your computer or phone, or message photos straight to ',
    row4BodyAfterLink:
      ' on Telegram. Connect Google and Telegram once so your bonus credits and VIP batch quota stay synced everywhere.',
    stepsHeading: 'Three quick steps to a clean cutout',
    steps: [
      {
        title: 'Pick or paste a photo',
        desc: 'Choose a JPG, PNG, or WEBP file up to 15 MB from your device, drag it into the box above, or press Ctrl+V—no registration required.'
      },
      {
        title: 'Automatic subject isolation',
        desc: 'Tveezal BG detects your foreground subject in seconds. Hold Compare anytime to inspect sharp edge details against the original shot.'
      },
      {
        title: 'Adjust backdrop or save in HD',
        desc: 'Click Download HD for a crisp transparent PNG, or pick Pure White, Passport Blue, DSLR blur, and shadows inside the editor.'
      }
    ],
    whyHeading: 'Why creators choose Tveezal BG',
    whySub: 'Full-resolution cutouts without the usual paywall catch',
    whyBody:
      'Many online removers shrink free images into soft previews or charge high monthly renewals just to download full pixels. Tveezal BG outputs 100% Original HD files directly in your browser, pairs with @TveezalBgBot on Telegram, and offers transparent one-time VIP passes from ₹69/month with zero auto-debit.',
    useCasesHeading: 'Built for everyday & commercial use cases',
    useCasesSub: 'Open a dedicated workflow tailored to your exact photo task.',
    useCases: [
      {
        slug: 'ecommerce-background-remover',
        title: 'E-commerce',
        desc: 'Pure White #FFFFFF product listings for Amazon, Flipkart & Shopify.',
        tag: 'Catalogs'
      },
      {
        slug: 'passport-photo-blue',
        title: 'Passport photo',
        desc: 'Compliant Passport Blue & white ID backdrops in seconds.',
        tag: 'ID & Visa'
      },
      {
        slug: 'logo-background-remover',
        title: 'Logo',
        desc: 'Make brand marks, icons & badges transparent without jagged borders.',
        tag: 'Branding'
      },
      {
        slug: 'car-background-remover',
        title: 'Cars',
        desc: 'Isolate vehicles cleanly from busy lots for dealership galleries.',
        tag: 'Automotive'
      },
      {
        slug: 'signature-background-remover',
        title: 'Signature',
        desc: 'Extract ink signatures from paper onto crisp transparent PNGs.',
        tag: 'Documents'
      }
    ],
    altHeading: 'Looking for a remove.bg alternative?',
    altSub:
      'Get studio-grade edge accuracy, full-HD free downloads, and flexible one-time pricing built for creators and sellers.',
    altPoints: [
      {
        title: 'Free 100% Original HD downloads',
        desc: 'Keep every pixel of your original photo instead of getting stuck with low-res previews.'
      },
      {
        title: 'Built-in White & Passport Blue studio',
        desc: 'Apply marketplace white, ID blue, DSLR blur, and drop shadows without leaving the tab.'
      },
      {
        title: 'Zero auto-debit VIP passes (from ₹69/mo)',
        desc: 'One-time plans with 1,000–5,000 HD images/month and 10-photo batch mode—never auto-charged.'
      },
      {
        title: 'Browser + @TveezalBgBot Telegram sync',
        desc: 'Edit in your web browser or right inside Telegram chat with shared account credits.'
      }
    ],
    altCta: 'Try Tveezal BG Free',
    bulkHeading: 'Process up to 10 photos in one batch',
    bulkBody:
      'Skip uploading catalog shots one by one. Clean up to 10 product, portrait, or inventory photos together in a single VIP batch while preserving 100% original resolution.',
    bulkBtn: 'Upload images (VIP)',
    testimonialsHeading: 'Trusted by sellers, studios & creators',
    testimonialsSub: 'Sample user feedback placeholders showcasing how teams use Tveezal BG daily.',
    testimonials: [
      {
        name: 'Aarav Mehta',
        role: 'E-Commerce Seller • Placeholder Review',
        quote:
          'Switching our catalog workflow to Tveezal BG saved hours every week. The 10-image batch mode outputs clean #FFFFFF listings without blurring small labels.'
      },
      {
        name: 'Priya Nair',
        role: 'Portrait & ID Studio • Placeholder Review',
        quote:
          'Walk-in passport and visa customers love the fast Passport Blue backdrop toggle. Hair and spectacle edges look crisp straight out of the browser.'
      },
      {
        name: 'Daniel Brooks',
        role: 'Thumbnail Designer • Placeholder Review',
        quote:
          'Having full-resolution transparent PNGs for free plus quick drop shadows right in the editor means I no longer open heavy desktop software for quick cutouts.'
      }
    ],
    faqHeading: 'Frequently asked questions',
    faqSub: 'Clear answers on 100% Original HD exports, credits, Telegram sync, and privacy.',
    faqs: [
      {
        q: '1. What is Tveezal BG and how does it work?',
        a: 'Tveezal BG is an instant browser studio that detects the main subject in your photo and strips the backdrop in 100% Original HD within seconds—no manual brushing required.'
      },
      {
        q: '2. Is Tveezal BG free to use without signing up?',
        a: 'Yes! You can edit immediately with zero sign-up required. Visitors receive 5 free 100% Original HD cutouts daily directly on the site.'
      },
      {
        q: '3. How do I remove a background from an image on Tveezal BG?',
        a: 'Click Upload image, drag and drop a file, or press Ctrl+V. After 3 to 6 seconds, pick a backdrop color or blur if needed and click Download HD.'
      },
      {
        q: '4. Why is Tveezal BG better than other background removers?',
        a: 'Unlike platforms that restrict free exports to small previews, Tveezal BG outputs full original resolution cutouts and syncs smoothly with @TveezalBgBot on Telegram.'
      },
      {
        q: '5. Can I use Tveezal BG on Telegram as well?',
        a: 'Yes! Send images directly inside Telegram to @TveezalBgBot, and link your Google and Telegram accounts so your VIP quota works on both.'
      },
      {
        q: '6. How can I earn extra free HD credits without paying?',
        a: 'Sign in with Google or Telegram, share your personal referral link, and earn +2 permanent bonus HD credits whenever a new friend joins.'
      },
      {
        q: '7. What types of photos work best with Tveezal BG?',
        a: 'Portraits, messy hair, retail products, cars, pets, logos, handwritten signatures, and social graphics all isolate cleanly.'
      },
      {
        q: '8. Can I create white-background product photos or blue passport photos?',
        a: 'Absolutely! Open the Background tab inside the Studio Editor to apply Pure White (#FFFFFF), Passport Blue, gradients, or custom hex colors in one click.'
      },
      {
        q: '9. Are my personal photos kept private and safe?',
        a: 'Yes, 100%. Uploaded photos transfer over encrypted connections and are automatically deleted immediately after processing—never stored.'
      },
      {
        q: '10. Do I need to download any software or mobile app?',
        a: 'No installation needed. Tveezal BG runs directly in Chrome, Safari, Edge, and mobile browsers.'
      },
      {
        q: '11. What if I need to remove backgrounds from many photos at once?',
        a: 'Any VIP plan (starting at ₹69/month with zero auto-debit) unlocks 10-Image Batch Mode so you can clean up to 10 images at once.'
      },
      {
        q: '12. How can I contact support if I have a question or feedback?',
        a: 'Use the Contact link in the menu or footer to send a message anytime, or reach out through @TveezalBgBot for quick help.'
      }
    ],
    exploreHeading: 'Explore more Studio Editor features',
    exploreLinks: [
      { label: 'Remove White Background', href: '/remove-white-background' },
      { label: 'Transparent PNG Maker', href: '/transparent-png-maker' },
      { label: 'Passport Photo Blue', href: '/passport-photo-blue' },
      { label: 'Blur Background', href: '/blur-background' },
      { label: 'Bulk Background Remover', href: '/bulk-background-remover' },
      { label: 'Blog & Tutorials', href: '/blog' }
    ]
  },
  hi: {
    htmlLang: 'hi',
    pageTitle: 'Tveezal BG – मुफ्त HD बैकग्राउंड रिमूवर ऑनलाइन',
    metaDescription:
      'Tveezal BG से 100% ओरिजिनल HD में फोटो का बैकग्राउंड मुफ्त हटाएं। बिना साइन-अप के ट्रांसपेरेंट PNG, व्हाइट कैटलॉग और ब्लू पासपोर्ट फोटो सेकंडों में बनाएं।',
    heroBadge: '100% ओरिजिनल HD • बिना वॉटरमार्क • वेब व टेलीग्राम सिंक',
    heroH1: '100% ओरिजिनल HD में फोटो का बैकग्राउंड मुफ्त हटाएं',
    heroSubtitle:
      'किसी भी पोर्ट्रेट, ई-कॉमर्स प्रोडक्ट, कार या लोगो को सेकंडों में साफ ट्रांसपेरेंट PNG या स्टूडियो व्हाइट व पासपोर्ट ब्लू बैकग्राउंड में बदलें—बिना किसी साइन-अप के।',
    dropHint: 'फोटो यहाँ ड्रॉप करें या पेस्ट करें',
    uploadBtn: 'फोटो अपलोड करें',
    telegramReward: '@EMOTCH टेलीग्राम चैनल से जुड़ें (+2 क्रेडिट्स)',
    originalLabel: 'ओरिजिनल',
    removedLabel: 'बैकग्राउंड हटाया गया',
    sampleHeading: 'या नीचे दिए सैंपल फोटो से तुरंत आज़माएं:',
    trustItems: [
      { label: 'No signup (बिना साइन-अप)' },
      { label: 'Free HD download (मुफ्त HD डाउनलोड)' },
      { label: 'Photos auto-deleted (फोटो ऑटो-डिलीट)' },
      { label: '1,25,400+ कटआउट्स तैयार (सैंपल काउंटर)', highlight: true }
    ],
    categoryHeading: 'एक कटआउट स्टूडियो। हर तरह की फोटो के लिए तैयार।',
    categorySub:
      'लोगों, प्रोडक्ट्स, गाड़ियों, ऑब्जेक्ट्स और ब्रांड लोगो के बैकग्राउंड को पूरी ओरिजिनल क्लैरिटी में अपने आप अलग करें।',
    categoryTabs: [
      { id: 'people', label: 'People' },
      { id: 'products', label: 'Products' },
      { id: 'cars', label: 'Cars' },
      { id: 'objects', label: 'Objects' },
      { id: 'logos', label: 'Logos' }
    ],
    row1Title: 'एक क्लिक में बेहद साफ किनारों वाला कटआउट',
    row1Body:
      'बिना मैनुअल ब्रश या सिलेक्शन के कुछ ही सेकंड में फोटो के पीछे की भीड़ या कमरे का बैकग्राउंड हटाएं। उड़ते हुए बाल, चश्मा, फर और नाजुक किनारे बिना किसी सफेद बॉर्डर के साफ कटते हैं।',
    row2Title: 'दोबारा इस्तेमाल होने वाले ट्रांसपेरेंट PNG सेव करें',
    row2BodyBeforeLink: 'अपना कटआउट लॉसलेस ',
    row2LinkText: 'ट्रांसपेरेंट PNG',
    row2BodyAfterLink:
      ' के रूप में डाउनलोड करें और उसे यूट्यूब थंबनेल, पोस्टर, ऑनलाइन स्टोर बैनर या फ्लायर पर कहीं भी लगाएं—एक बार कटआउट बनाएं और हर प्रोजेक्ट में इस्तेमाल करें।',
    row3Title: 'स्टूडियो एडिटर में तुरंत नया बैकग्राउंड चुनें',
    row3Body:
      'सिर्फ ट्रांसपेरेंट ही नहीं—एक क्लिक में Amazon व Flipkart के लिए प्योर व्हाइट (#FFFFFF), पासपोर्ट के लिए ब्लू (#0066CC), कस्टम रंग, DSLR बैकग्राउंड ब्लर या नेचुरल ड्रॉप शैडो जोड़ें।',
    row3Apply: 'लगाएं',
    row4Title: 'ब्राउज़र और टेलीग्राम पर एक साथ काम करें',
    row4BodyBeforeLink:
      'अपने लैपटॉप या मोबाइल ब्राउज़र से एडिट करें, या सीधे टेलीग्राम पर ',
    row4BodyAfterLink:
      ' को फोटो भेजें। गूगल और टेलीग्राम अकाउंट लिंक करने पर आपके क्रेडिट्स और VIP प्लान दोनों जगह सिंक रहते हैं।',
    stepsHeading: 'साफ कटआउट बनाने के 3 आसान स्टेप्स',
    steps: [
      {
        title: 'फोटो चुनें या पेस्ट करें',
        desc: '15 MB तक की JPG, PNG या WEBP फोटो अपलोड करें, ड्रैग-ड्रॉप करें या Ctrl+V दबाकर पेस्ट करें—लॉगिन जरूरी नहीं।'
      },
      {
        title: 'ऑटोमैटिक बैकग्राउंड रिमूवल',
        desc: 'Tveezal BG कुछ ही सेकंड में मुख्य विषय को पहचानकर बैकग्राउंड हटा देता है। आप कंपेयर बटन से ओरिजिनल से मिलान कर सकते हैं।'
      },
      {
        title: 'एडिट करें और 100% HD में सेव करें',
        desc: 'सीधे ट्रांसपेरेंट PNG डाउनलोड करें, या प्योर व्हाइट, पासपोर्ट ब्लू, ब्लर और शैडो लगाकर फुल रेजोल्यूशन में सेव करें।'
      }
    ],
    whyHeading: 'क्रिएटर्स Tveezal BG क्यों चुनते हैं',
    whySub: 'बिना धुंधले प्रीव्यू के 100% ओरिजिनल HD क्वालिटी',
    whyBody:
      'ज्यादातर वेबसाइट्स मुफ्त डाउनलोड को छोटा या धुंधला कर देती हैं। Tveezal BG आपको ब्राउज़र में ही फुल ओरिजिनल HD फाइल देता है, टेलीग्राम बॉट से जुड़ता है, और ₹69/महीना से शुरू होने वाले बिना ऑटो-डेबिट वाले VIP प्लान प्रदान करता है।',
    useCasesHeading: 'हर काम और बिज़नेस के लिए खास टूल्स',
    useCasesSub: 'अपनी जरूरत के हिसाब से सीधे समर्पित टूल पेज खोलें।',
    useCases: [
      {
        slug: 'ecommerce-background-remover',
        title: 'E-commerce',
        desc: 'Amazon, Flipkart व Shopify के लिए प्योर व्हाइट #FFFFFF प्रोडक्ट फोटो।',
        tag: 'कैटलॉग'
      },
      {
        slug: 'passport-photo-blue',
        title: 'Passport photo',
        desc: 'वीज़ा व आईडी के लिए तुरंत पासपोर्ट ब्लू और व्हाइट बैकग्राउंड।',
        tag: 'पासपोर्ट'
      },
      {
        slug: 'logo-background-remover',
        title: 'Logo',
        desc: 'ब्रांड लोगो और आइकन के पीछे का सफेद रंग हटाकर PNG बनाएं।',
        tag: 'ब्रांडिंग'
      },
      {
        slug: 'car-background-remover',
        title: 'Cars',
        desc: 'पार्किंग या सड़क से कार व बाइक को साफ शोरूम लुक में अलग करें।',
        tag: 'ऑटोमोबाइल'
      },
      {
        slug: 'signature-background-remover',
        title: 'Signature',
        desc: 'कागज पर किए गए हस्ताक्षर को साफ ट्रांसपेरेंट PNG में बदलें।',
        tag: 'डॉक्यूमेंट्स'
      }
    ],
    altHeading: 'remove.bg का बेहतर विकल्प खोज रहे हैं?',
    altSub:
      'भारतीय और ग्लोबल क्रिएटर्स, ऑनलाइन सेलर्स व फोटो स्टूडियोज़ के लिए तेज, किफायती और 100% HD समाधान।',
    altPoints: [
      {
        title: 'मुफ्त 100% ओरिजिनल HD डाउनलोड',
        desc: 'बिना क्वालिटी घटाए या वॉटरमार्क लगाए फुल-HD ट्रांसपेरेंट कटआउट सेव करें।'
      },
      {
        title: 'इन-बिल्ट व्हाइट व पासपोर्ट ब्लू स्टूडियो',
        desc: 'मार्केटप्लेस व्हाइट, आईडी ब्लू, DSLR ब्लर और शैडो एक ही स्क्रीन पर लगाएं।'
      },
      {
        title: 'जीरो ऑटो-डेबिट VIP पास (₹69/माह से)',
        desc: '1,000 से 5,000 HD इमेज और 10-फोटो बल्क मोड, बिना किसी ऑटोमैटिक कटौती के।'
      },
      {
        title: 'वेब व @TveezalBgBot टेलीग्राम सिंक',
        desc: 'वेबसाइट या टेलीग्राम चैट—जहाँ चाहें वहाँ से वही क्रेडिट्स इस्तेमाल करें।'
      }
    ],
    altCta: 'Tveezal BG मुफ्त आज़माएं',
    bulkHeading: 'एक साथ 10 फोटो का बैकग्राउंड हटाएं',
    bulkBody:
      'दुकान या कैटलॉग के लिए एक-एक फोटो अपलोड करने की जरूरत नहीं। VIP बैच मोड से एक बार में 10 फोटो तक प्रोसेस करें और 100% ओरिजिनल HD में डाउनलोड करें।',
    bulkBtn: 'बैच इमेज अपलोड करें (VIP)',
    testimonialsHeading: 'सेलर्स, स्टूडियोज़ और क्रिएटर्स का भरोसा',
    testimonialsSub: 'टीमें रोज़मर्रा के काम में Tveezal BG का इस्तेमाल कैसे करती हैं (सैंपल रिव्यूज़)।',
    testimonials: [
      {
        name: 'आरव मेहता',
        role: 'ई-कॉमर्स सेलर • सैंपल रिव्यू',
        quote:
          'हमारे कैटलॉग के लिए 10-फोटो बैच मोड बहुत समय बचाता है। छोटे प्रोडक्ट लेबल भी प्योर व्हाइट बैकग्राउंड पर बिल्कुल साफ दिखते हैं।'
      },
      {
        name: 'प्रिया नायर',
        role: 'फोटो स्टूडियो ऑनर • सैंपल रिव्यू',
        quote:
          'पासपोर्ट और वीज़ा फोटो के लिए एक क्लिक में ब्लू बैकग्राउंड लग जाता है और बालों के किनारे भी बहुत नेचुरल आते हैं।'
      },
      {
        name: 'डैनियल ब्रूक्स',
        role: 'थंबनेल डिज़ाइनर • सैंपल रिव्यू',
        quote:
          'मुफ्त में फुल रेजोल्यूशन PNG और इन-बिल्ट ड्रॉप शैडो मिलने से अब छोटे काम के लिए भारी सॉफ्टवेयर नहीं खोलना पड़ता।'
      }
    ],
    faqHeading: 'अक्सर पूछे जाने वाले सवाल (FAQs)',
    faqSub: '100% ओरिजिनल HD कटआउट, क्रेडिट्स, टेलीग्राम सिंक और प्राइवेसी से जुड़े जवाब।',
    faqs: [
      {
        q: '1. Tveezal BG क्या है और यह कैसे काम करता है?',
        a: 'Tveezal BG एक ऑनलाइन स्टूडियो टूल है जो आपके फोटो के मुख्य विषय को पहचानकर कुछ ही सेकंड में 100% ओरिजिनल HD में बैकग्राउंड हटा देता है।'
      },
      {
        q: '2. क्या बिना साइन-अप के Tveezal BG मुफ्त इस्तेमाल कर सकते हैं?',
        a: 'जी हाँ! बिना अकाउंट बनाए भी आप वेबसाइट पर रोज़ाना 5 फोटो 100% ओरिजिनल HD में मुफ्त एडिट कर सकते हैं।'
      },
      {
        q: '3. Tveezal BG पर फोटो का बैकग्राउंड कैसे हटाएं?',
        a: 'Upload image बटन पर क्लिक करें, फोटो ड्रैग करें या Ctrl+V से पेस्ट करें। 3–6 सेकंड में कटआउट तैयार होने पर रंग चुनें और Download HD दबाएं।'
      },
      {
        q: '4. Tveezal BG बाकी वेबसाइट्स से बेहतर क्यों है?',
        a: 'यह मुफ्त यूज़र्स के फोटो की क्वालिटी कम नहीं करता—आपको पूरा ओरिजिनल HD आउटपुट और टेलीग्राम बॉट सिंक एक साथ मिलता है।'
      },
      {
        q: '5. क्या मैं टेलीग्राम पर भी Tveezal BG इस्तेमाल कर सकता हूँ?',
        a: 'हाँ! आप @TveezalBgBot पर सीधे फोटो भेजकर बैकग्राउंड हटा सकते हैं और Google व Telegram लिंक करके एक ही VIP कोटा दोनों जगह चला सकते हैं।'
      },
      {
        q: '6. बिना पैसे दिए अतिरिक्त मुफ्त HD क्रेडिट्स कैसे मिल सकते हैं?',
        a: 'Google या Telegram से लॉगिन करके अपना रेफरल लिंक दोस्तों को भेजें—हर नए दोस्त के जुड़ने पर आपको +2 स्थायी बोनस HD क्रेडिट मिलते हैं।'
      },
      {
        q: '7. किस तरह की फोटो पर Tveezal BG सबसे अच्छा काम करता है?',
        a: 'पोर्ट्रेट, उलझे बाल, ई-कॉमर्स प्रोडक्ट्स, कार-बाइक, पालतू जानवर, लोगो और हस्ताक्षर सभी पर साफ कटआउट बनता है।'
      },
      {
        q: '8. क्या मैं व्हाइट प्रोडक्ट फोटो या ब्लू पासपोर्ट फोटो बना सकता हूँ?',
        a: 'बिल्कुल! स्टूडियो एडिटर के Background टैब में प्योर व्हाइट (#FFFFFF), पासपोर्ट ब्लू, ग्रेडिएंट या कोई भी कस्टम रंग एक क्लिक में लगा सकते हैं।'
      },
      {
        q: '9. क्या मेरी निजी तस्वीरें यहाँ सुरक्षित रहती हैं?',
        a: 'हाँ, 100%। अपलोड किए गए फोटो एन्क्रिप्टेड कनेक्शन से प्रोसेस होते हैं और प्रोसेसिंग के तुरंत बाद ऑटोमैटिक डिलीट हो जाते हैं।'
      },
      {
        q: '10. क्या इसके लिए कोई ऐप या सॉफ्टवेयर डाउनलोड करना होगा?',
        a: 'नहीं, किसी डाउनलोड की जरूरत नहीं है। यह मोबाइल और कंप्यूटर के Chrome, Safari या Edge ब्राउज़र में सीधे चलता है।'
      },
      {
        q: '11. एक साथ कई फोटो का बैकग्राउंड हटाने के लिए क्या विकल्प है?',
        a: '₹69/महीना से शुरू होने वाले किसी भी VIP प्लान में 10-इमेज बैच मोड अनलॉक होता है जिससे 10 फोटो एक साथ प्रोसेस होते हैं।'
      },
      {
        q: '12. किसी सवाल या मदद के लिए सपोर्ट से संपर्क कैसे करें?',
        a: 'आप ऊपर मेन्यू या फुटर में मौजूद Contact पेज से सीधा संदेश भेज सकते हैं या @TveezalBgBot पर संपर्क कर सकते हैं।'
      }
    ],
    exploreHeading: 'स्टूडियो एडिटर के अन्य फीचर्स देखें',
    exploreLinks: [
      { label: 'Remove White Background', href: '/remove-white-background' },
      { label: 'Transparent PNG Maker', href: '/transparent-png-maker' },
      { label: 'Passport Photo Blue', href: '/passport-photo-blue' },
      { label: 'Blur Background', href: '/blur-background' },
      { label: 'Bulk Background Remover', href: '/bulk-background-remover' },
      { label: 'Blog & Tutorials', href: '/blog' }
    ]
  }
};
