export type Product = {
  id: string;
  variantId?: string;
  handle: string;
  title: string;
  price: number;
  featuredImage: string;
  gallery: string[];
  collection: string;
  productNumber: string;
  materials: string;
  size: string;
  careInstructions: string;
  shippingInformation: string;
  story: {
    inspiration: string;
    designProcess: string;
    culturalContext: string;
    designerNotes: string;
  };
  isDrop?: boolean;
  dropSlug?: string;
  // Backend only (not exposed in UI)
  qikinkMetadata: {
    sku: string;
    variantId: string;
    printType: string;
    printArea: string;
    fulfillmentData: string;
    shippingData: string;
  };
};

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod_01",
    handle: "90s-nostalgia-tote-01",
    title: "90s Nostalgia Tote No. 01",
    price: 849,
    featuredImage: "/boombox.jpg",
    gallery: ["/boombox.jpg"],
    collection: "90s-desi-nostalgia",
    productNumber: "90s Desi Nostalgia No. 001",
    materials: "100% Cotton Canvas",
    size: "15\" x 15\"",
    careInstructions: "Machine wash cold, inside out.",
    shippingInformation: "Ships in 3-5 business days.",
    story: {
      inspiration: "The iconic dual-cassette boombox that powered 90s street corners and terrace parties.",
      designProcess: "We distressed a vintage illustration to capture the worn, loved texture of a classic stereo.",
      culturalContext: "Before Spotify, this was the centerpiece of every Indian gathering.",
      designerNotes: "The faded mustard background is matched exactly to 1993 magazine advertisements."
    },
    qikinkMetadata: {
      sku: "TOTE-90S-01",
      variantId: "V-TOTE-1",
      printType: "DTG",
      printArea: "Center Front",
      fulfillmentData: "Provider: Qikink",
      shippingData: "Standard"
    }
  },
  {
    id: "prod_new_01",
    handle: "blow-horn-metal-poster",
    title: "Blow Horn Truck Art No. 01",
    price: 1499,
    featuredImage: "/truck-art.jpg",
    gallery: ["/truck-art.jpg"],
    collection: "90s-desi-nostalgia",
    productNumber: "90s Desi Nostalgia No. 002",
    materials: "Premium Matte Metal",
    size: "18\" x 24\"",
    careInstructions: "Wipe with a clean, dry cloth.",
    shippingInformation: "Ships securely packaged in 5-7 business days.",
    story: {
      inspiration: "The vibrant, chaotic, and beautiful hand-painted truck art of Indian highways.",
      designProcess: "Digitally restored from original photographs of a 1990 Tata truck traveling through Punjab.",
      culturalContext: "'Horn OK Please' is arguably the most viewed piece of typography in India.",
      designerNotes: "We retained the slight asymmetries that prove this was originally painted by a human hand, not a computer."
    },
    qikinkMetadata: {
      sku: "MET-TRK-01",
      variantId: "V-MET-1",
      printType: "UV Print",
      printArea: "Full Edge-to-Edge",
      fulfillmentData: "Provider: Qikink",
      shippingData: "Fragile"
    }
  },
  {
    id: "prod_new_02",
    handle: "vintage-floral-tapestry",
    title: "Vintage Floral Tapestry",
    price: 999,
    featuredImage: "/floral-pattern.jpg",
    gallery: ["/floral-pattern.jpg"],
    collection: "90s-desi-nostalgia",
    productNumber: "90s Desi Nostalgia No. 003",
    materials: "Lightweight Polyester Blend",
    size: "50\" x 60\"",
    careInstructions: "Machine wash cold on gentle cycle.",
    shippingInformation: "Ships folded in a protective sleeve.",
    story: {
      inspiration: "The vivid, geometric floral patterns found on 90s Indian textiles and tin sweet boxes.",
      designProcess: "We extracted the lotus and rose motifs and reconstructed them into a seamless, high-contrast repeating pattern.",
      culturalContext: "These patterns were the backdrop of every festival, wedding, and celebration in 90s India.",
      designerNotes: "The intense pink and yellow color palette was chosen to instantly evoke the warmth of an Indian summer."
    },
    qikinkMetadata: {
      sku: "TAP-FLO-01",
      variantId: "V-TAP-1",
      printType: "Dye Sublimation",
      printArea: "Full Edge-to-Edge",
      fulfillmentData: "Provider: Qikink",
      shippingData: "Standard"
    }
  },
  {
    id: "prod_02",
    handle: "cyberpunk-mumbai-acrylic-04",
    title: "Cyberpunk Mumbai Acrylic No. 004",
    price: 1499,
    featuredImage: "/placeholder-acrylic-1.jpg",
    gallery: ["/placeholder-acrylic-1.jpg"],
    collection: "cyberpunk-mumbai",
    productNumber: "Cyberpunk Mumbai No. 004",
    materials: "Premium 5mm Acrylic",
    size: "18\" x 24\"",
    careInstructions: "Wipe with a clean, damp microfiber cloth.",
    shippingInformation: "Ships securely packaged in 5-7 business days.",
    story: {
      inspiration: "A vision of Mumbai in 2077 where neon Marathi signs illuminate the monsoon rain.",
      designProcess: "Created through a blend of architectural photography and digital painting.",
      culturalContext: "Exploring the intersection of high-tech futures and deeply rooted Indian heritage.",
      designerNotes: "We pushed the contrast on the neon purples to ensure they pop vividly when light hits the acrylic surface."
    },
    qikinkMetadata: {
      sku: "ACR-CYB-04",
      variantId: "V-ACR-4",
      printType: "UV Print",
      printArea: "Full Edge-to-Edge",
      fulfillmentData: "Provider: Qikink",
      shippingData: "Fragile"
    }
  },
  {
    id: "prod_03",
    handle: "matchbox-archive-poster-01",
    title: "Matchbox Archive Poster Series 01",
    price: 899,
    featuredImage: "/placeholder-poster-1.jpg",
    gallery: ["/placeholder-poster-1.jpg"],
    collection: "matchbox-archive",
    productNumber: "Archive Series 01",
    materials: "Matte Museum-Quality Paper",
    size: "12\" x 18\"",
    careInstructions: "Avoid direct sunlight.",
    shippingInformation: "Ships rolled in a protective tube.",
    story: {
      inspiration: "The vibrant, slightly misregistered printing of mid-century Indian matchboxes.",
      designProcess: "Curated from over 500 vintage matchboxes sourced from bazaars across South India.",
      culturalContext: "Matchbox art was the most accessible form of commercial pop art in 20th century India.",
      designerNotes: "We deliberately retained the offset printing errors from the original scans to preserve authenticity."
    },
    isDrop: true,
    dropSlug: "vintage-matchbox-drop-01",
    qikinkMetadata: {
      sku: "POS-MAT-01",
      variantId: "V-POS-1",
      printType: "Fine Art Print",
      printArea: "Full Bleed",
      fulfillmentData: "Provider: Qikink",
      shippingData: "Tube"
    }
  }
];

export const MOCK_COLLECTIONS = [
  {
    slug: "90s-desi-nostalgia",
    title: "90s Desi Nostalgia",
    description: "The objects that shaped everyday India.",
    mood: "Warm sunlight, cassette tapes, worn textures."
  },
  {
    slug: "cyberpunk-mumbai",
    title: "Cyberpunk Mumbai",
    description: "Heritage meets the neon future.",
    mood: "Rain, neon, Mumbai nights, reflective surfaces."
  },
  {
    slug: "matchbox-archive",
    title: "Matchbox Archive",
    description: "Commercial pop art of the 20th century.",
    mood: "Vintage paper, offset printing, bazaar aesthetics."
  }
];

export const MOCK_DROPS = [
  {
    slug: "vintage-matchbox-drop-01",
    title: "Vintage Matchbox Drop #01",
    description: "A highly limited release of 5 restored matchbox designs from 1974.",
    releaseDate: "2026-07-01T10:00:00Z"
  }
];
