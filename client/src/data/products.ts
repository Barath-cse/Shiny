import { Product, ProductCategory, ProductFiltersState } from '../types'

export const products: Product[] = [
  // ==================== RINGS ====================
  {
    id: 'shiny-ring-01',
    name: 'Aura Croissant Dome Ring',
    slug: 'aura-croissant-dome-ring',
    subtitle: 'Signature Sculpted Statement Band',
    category: 'rings',
    price: 1899,
    originalPrice: 2499,
    badge: 'Best Seller',
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.9,
    reviewsCount: 312,
    stock: 14,
    inStock: true,
    availableSizes: ['Size 5', 'Size 6', 'Size 7', 'Size 8', 'Size 9'],
    availableColors: ['18K Gold', 'Rose Gold', 'Silver'],
    material: '18K PVD Gold on 316L Surgical Grade Steel',
    coreMetal: '316L Surgical Stainless Steel',
    coating: '10x Vapor Deposition Finish',
    waterproofRating: '100% Shower, Pool & Gym Proof',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=1000&q=85',
    ],
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1000&q=85',
    description:
      'Our hallmark everyday ring. Crafted with a sculptural Parisian croissant fluting that catches the light from every angle. Built with a vacuum-sealed 18K PVD gold layer designed for continuous daily wear without turning skin green.',
    features: [
      'Engineered for showers, hand-washing, and daily activity',
      'Hypoallergenic surgical steel core safe for sensitive skin',
      'Comfort-fit rounded interior contour',
      'Includes signature SHINY luxury keepsake pouch',
    ],
    antiTarnishCare:
      'Rinse with fresh water after swimming in chlorinated pools or the ocean. Gently buff with a soft lint-free cloth to restore its mirror brilliance.',
  },
  {
    id: 'shiny-ring-02',
    name: 'Éternelle Pavé Eternity Ring',
    slug: 'eternelle-pave-eternity-ring',
    subtitle: 'Flawless 5A Lab Zirconia Band',
    category: 'rings',
    price: 2199,
    originalPrice: 2899,
    badge: 'New In',
    isBestSeller: false,
    isNewArrival: true,
    rating: 4.9,
    reviewsCount: 142,
    stock: 9,
    inStock: true,
    availableSizes: ['Size 5', 'Size 6', 'Size 7', 'Size 8'],
    availableColors: ['18K Gold', 'Silver'],
    material: '18K PVD Gold with 5A Hand-Set Cubic Zirconia',
    coreMetal: '316L Stainless Steel',
    coating: 'Prong-Lock Vacuum Micro-Coat',
    waterproofRating: 'Resistant to Hand Sanitizer & Water',
    images: [
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85',
    ],
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=1000&q=85',
    description:
      'An unbroken circle of diamond-grade fire. Each stone is individually prong-set within our anti-tarnish steel architecture, allowing you to wash your hands and wear lotions without clouding the stones.',
    features: [
      'Micro-prong settings that securely lock stones in place',
      'Resistant to discoloration from hand sanitizers and soaps',
      'Slim profile perfect for stacking with solitaire bands',
      'Non-tarnish 18K protective finish',
    ],
    antiTarnishCare:
      'Clean periodically with mild soapy water and a soft baby toothbrush around the prongs, then rinse and pat dry.',
  },
  {
    id: 'shiny-ring-03',
    name: 'Solaris Hammered Signet Ring',
    slug: 'solaris-hammered-signet-ring',
    subtitle: 'Textured Oval Golden Signet',
    category: 'rings',
    price: 1799,
    originalPrice: 2299,
    badge: 'Waterproof',
    isBestSeller: false,
    isNewArrival: false,
    rating: 4.8,
    reviewsCount: 98,
    stock: 18,
    inStock: true,
    availableSizes: ['Size 6', 'Size 7', 'Size 8', 'Size 9'],
    availableColors: ['18K Gold', 'Silver'],
    material: '18K Heavy PVD Gold on 316L Surgical Steel',
    coreMetal: '316L Solid Surgical Steel',
    coating: 'Thermal Vapor Nano-Plating',
    waterproofRating: '100% Shower, Gym & Ocean Proof',
    images: [
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=1000&q=85',
    ],
    image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85',
    description:
      'Inspired by ancient Mediterranean amulets. Featuring an organic hand-hammered oval face that captures shimmering sunlight. Solid, substantial feel on the finger without tarnishing over time.',
    features: [
      'Substantial solid weight and organic hand-finished texture',
      'Scratch-resistant PVD coating',
      'Zero green skin marks guaranteed',
      'Tapered shank for effortless all-day wear',
    ],
    antiTarnishCare:
      'Wipe down after workouts or beach sessions. No chemical cleaners or polish pastes required.',
  },
  {
    id: 'shiny-ring-04',
    name: 'Verona Minimalist Stack Band',
    slug: 'verona-minimalist-stack-band',
    subtitle: 'Classic High-Polish D-Shape Band',
    category: 'rings',
    price: 1299,
    originalPrice: 1699,
    isBestSeller: false,
    isNewArrival: true,
    rating: 4.7,
    reviewsCount: 76,
    stock: 22,
    inStock: true,
    availableSizes: ['Size 5', 'Size 6', 'Size 7', 'Size 8', 'Size 9'],
    availableColors: ['18K Gold', 'Rose Gold', 'Silver'],
    material: '18K PVD Plating on 316L Eco Steel',
    coreMetal: '316L Recycled Surgical Steel',
    coating: 'Ceramic Ion Barrier',
    waterproofRating: '24/7 Wear Certified',
    images: [
      'https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=1000&q=85',
    ],
    image: 'https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85',
    description:
      'The quintessential minimalist stacking ring. Polished to a liquid mirror shine, this 2mm D-shape band never needs to be taken off. Wear solo or layered across multiple fingers.',
    features: [
      '2mm comfort-fit profile',
      'Featherlight weight for 24/7 wear',
      'Smooth edges that will not snag silk or knitwear',
      'Hypoallergenic surgical foundation',
    ],
    antiTarnishCare:
      'Safe for daily handwashing. Keep away from harsh industrial bleaches and abrasive scourers.',
  },

  // ==================== NECKLACES ====================
  {
    id: 'shiny-neck-01',
    name: 'Soleil Medallion Snake Chain',
    slug: 'soleil-medallion-snake-chain',
    subtitle: 'Dual-Layered Roman Sun Pendant',
    category: 'necklaces',
    price: 2499,
    originalPrice: 3299,
    badge: 'Award Winner',
    isBestSeller: true,
    isNewArrival: false,
    rating: 5.0,
    reviewsCount: 489,
    stock: 12,
    inStock: true,
    availableSizes: ['16" Choker', '18" Standard', '20" Layering'],
    availableColors: ['18K Gold', 'Silver'],
    material: '18K Vacuum PVD Gold on 316L Steel',
    coreMetal: '316L Eco-Recycled Steel',
    coating: 'Ceramic Tarnish-Shield Barrier',
    waterproofRating: 'Submersible 50M • Saltwater Safe',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1000&q=85',
    ],
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1000&q=85',
    description:
      'The necklace that defined our brand. A sculpted Roman solar deity medallion paired with a silken liquid snake chain. Designed to be lived in 24/7 without tarnishing, whether in ocean surf or hot steam showers.',
    features: [
      'Adjustable extender link clasp',
      'Does not turn dark or leave black marks',
      'Ultra-fluid liquid glide chain links',
      'Laser-engraved SHINY authenticity seal',
    ],
    antiTarnishCare:
      'Store flat when not worn to prevent kinked snake links. Pat dry after saltwater dips.',
  },
  {
    id: 'shiny-neck-02',
    name: 'Atelier Bold Paperclip Chain',
    slug: 'atelier-bold-paperclip-chain',
    subtitle: 'Modern Architectural Link Necklace',
    category: 'necklaces',
    price: 2799,
    originalPrice: 3599,
    badge: 'Best Seller',
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.8,
    reviewsCount: 304,
    stock: 8,
    inStock: true,
    availableSizes: ['16" Choker', '18" Standard', '20" Layering'],
    availableColors: ['18K Gold', 'Silver'],
    material: '18K Heavy PVD Yellow Gold',
    coreMetal: '316L Solid Stainless Steel',
    coating: '10x Wear-Resistant Deposition',
    waterproofRating: 'Lifetime Waterproof Certified',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85',
    ],
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1000&q=85',
    description:
      'The quintessential minimalist luxury statement. Hand-assembled elongated links that catch light with high-mirror reflection. Clip the clasp into any link to wear at any custom collarbone length.',
    features: [
      'Infinite length adjustment by clipping into any link',
      'Substantial solid weight without feeling heavy',
      'Withstands chlorine, sweat, and perfumes',
      'Packaged in bespoke velvet case',
    ],
    antiTarnishCare:
      'Rinse with warm water occasionally to clear residues from link crevices.',
  },
  {
    id: 'shiny-neck-03',
    name: 'Venetian Liquid Box Chain',
    slug: 'venetian-liquid-box-chain',
    subtitle: 'Ultra-Fluid Micro Box Weave',
    category: 'necklaces',
    price: 1999,
    originalPrice: 2599,
    badge: 'New In',
    isBestSeller: false,
    isNewArrival: true,
    rating: 4.9,
    reviewsCount: 88,
    stock: 16,
    inStock: true,
    availableSizes: ['16" Choker', '18" Standard'],
    availableColors: ['18K Gold', 'Rose Gold', 'Silver'],
    material: '18K Gold Vacuum Ion Coating on Steel',
    coreMetal: '316L Surgical Grade Steel',
    coating: 'Ceramic Micro-Seal',
    waterproofRating: 'Submersible & Shower Safe',
    images: [
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=85',
    ],
    image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85',
    description:
      'A dense, fluid box link that drapes effortlessly across the collarbone like spun gold. The geometric faceted edges reflect light dynamically, making it a sublime daily essential.',
    features: [
      '1.8mm sleek modern profile',
      'Reinforced lobster claw clasp',
      'Resistant to sweat, perfume, and lotion',
      'Smooth glide that will not catch on clothing',
    ],
    antiTarnishCare:
      'Simply wipe with a clean microfiber cloth after heavy sweating or long flights.',
  },
  {
    id: 'shiny-neck-04',
    name: 'Celeste Floating Pearl Pendant',
    slug: 'celeste-floating-pearl-pendant',
    subtitle: 'Hand-Selected Baroque Pearl with Gold Bail',
    category: 'necklaces',
    price: 2399,
    originalPrice: 2999,
    isBestSeller: false,
    isNewArrival: false,
    rating: 4.8,
    reviewsCount: 112,
    stock: 7,
    inStock: true,
    availableSizes: ['18" Standard'],
    availableColors: ['18K Gold'],
    material: 'Freshwater Baroque Pearl & 18K PVD Gold',
    coreMetal: '316L Surgical Steel & Organic Pearl',
    coating: 'Nano-Clear Coating',
    waterproofRating: 'Splash & Shower Resistant',
    images: [
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1000&q=85',
    ],
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85',
    description:
      'A luminous, one-of-a-kind freshwater baroque pearl suspended from a delicate anti-tarnish cable chain. The gold hardware will never discolor, accentuating the pearl’s natural iridescence.',
    features: [
      'Natural organic pearl—each piece uniquely shaped by nature',
      'Solid non-tarnish 18K gold-coated bail',
      'Secure spring ring clasp with extender',
      'Feminine, editorial aesthetics',
    ],
    antiTarnishCare:
      'While the gold chain is waterproof, avoid harsh chemical detergents directly on the pearl to maintain its organic nacre luster.',
  },

  // ==================== EARRINGS ====================
  {
    id: 'shiny-ear-01',
    name: 'Siren Teardrop Statement Hoops',
    slug: 'siren-teardrop-statement-hoops',
    subtitle: 'Hollow Lightweight Sculptural Hoops',
    category: 'earrings',
    price: 1699,
    originalPrice: 2199,
    badge: 'Best Seller',
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.8,
    reviewsCount: 227,
    stock: 15,
    inStock: true,
    availableSizes: ['One Size'],
    availableColors: ['18K Gold', 'Silver'],
    material: '18K Mirror-Polished Gold PVD',
    coreMetal: 'Featherlight Surgical Titanium Core',
    coating: 'Thermal Vapor Nano-Plating',
    waterproofRating: 'Shower & Shampoo Resistant',
    images: [
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=1000&q=85',
    ],
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=1000&q=85',
    description:
      'Curved teardrop droplet contours that make an immediate statement while remaining extraordinarily lightweight. Specially engineered surgical steel posts guarantee zero irritation or discoloration for sensitive ears.',
    features: [
      'Hollow architecture ensures no ear dragging or stretching',
      'Click-in secure latching mechanism',
      'Zero green residue, even with hair products and perfumes',
      'Tested for ultra-sensitive piercings',
    ],
    antiTarnishCare:
      'Wipe posts with an alcohol swab periodically to maintain ear hygiene. The gold surface is completely immune to tarnishing.',
  },
  {
    id: 'shiny-ear-02',
    name: 'Celestial Twisted Huggie Hoops',
    slug: 'celestial-twisted-huggie-hoops',
    subtitle: 'Everyday Rope Twist Mini Hoops',
    category: 'earrings',
    price: 1499,
    originalPrice: 1999,
    badge: 'Waterproof',
    isBestSeller: false,
    isNewArrival: false,
    rating: 4.9,
    reviewsCount: 198,
    stock: 20,
    inStock: true,
    availableSizes: ['One Size'],
    availableColors: ['18K Gold', 'Rose Gold', 'Silver'],
    material: '18K PVD Champagne Gold',
    coreMetal: 'Hypoallergenic Surgical Steel',
    coating: 'Anti-Oxidation Seal',
    waterproofRating: 'Sleep & Shower Certified',
    images: [
      'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=85',
    ],
    image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=1000&q=85',
    description:
      'Engineered for 24/7 comfort so you will never need to take them off. The delicate twisted rope design reflects light dynamically, while the snug huggie fit ensures it never snags in hair, clothing, or bedsheets.',
    features: [
      'Rounded clicker clasp safe for sleeping',
      'Zero brass, copper, or nickel components',
      'Safe for first, second, or cartilage piercings',
      '12mm diameter snug profile',
    ],
    antiTarnishCare:
      'Can be worn in the shower and cleaned with regular gentle facial cleanser or body wash.',
  },
  {
    id: 'shiny-ear-03',
    name: 'Athena Fluted Oval Hoops',
    slug: 'athena-fluted-oval-hoops',
    subtitle: 'Chunky Ribbed Architectural Hoops',
    category: 'earrings',
    price: 1899,
    originalPrice: 2399,
    badge: 'New In',
    isBestSeller: false,
    isNewArrival: true,
    rating: 4.8,
    reviewsCount: 64,
    stock: 11,
    inStock: true,
    availableSizes: ['One Size'],
    availableColors: ['18K Gold', 'Silver'],
    material: '18K Heavy Vacuum Plating on Titanium Core',
    coreMetal: 'Lightweight Surgical Titanium',
    coating: 'Mirrored PVD Coat',
    waterproofRating: '100% Waterproof',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=1000&q=85',
    ],
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=85',
    description:
      'Fluted ridges and an elongated oval silhouette evoke neoclassical architecture. Hollow-cast to ensure zero lobe fatigue while providing bold runway presence.',
    features: [
      'High-relief fluted ridge detailing',
      'Sturdy hinge and click-lock post',
      'Titanium core reduces weight by 45%',
      'Non-allergenic gold coating',
    ],
    antiTarnishCare:
      'Rinse with warm tap water to remove hair spray or serum buildup, then dry with a soft cloth.',
  },

  // ==================== BRACELETS ====================
  {
    id: 'shiny-brac-01',
    name: 'Riviera Flat Herringbone Bracelet',
    slug: 'riviera-flat-herringbone-bracelet',
    subtitle: 'Liquid Gold Flexible Wrist Chain',
    category: 'bracelets',
    price: 1999,
    originalPrice: 2699,
    badge: 'Waterproof',
    isBestSeller: false,
    isNewArrival: false,
    rating: 4.9,
    reviewsCount: 184,
    stock: 10,
    inStock: true,
    availableSizes: ['6.5" Small', '7.0" Regular', '7.5" Large'],
    availableColors: ['18K Gold', 'Rose Gold', 'Silver'],
    material: '18K Champagne Gold Vacuum PVD',
    coreMetal: 'Medical Grade 316L Stainless Steel',
    coating: 'Anti-Scratch & Anti-Corrosion Armor',
    waterproofRating: 'Chlorine & Saltwater Proof',
    images: [
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1000&q=85',
    ],
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1000&q=85',
    description:
      'Lays completely flat against your skin with a supple liquid silk drape. The Riviera bracelet will not kink permanently or lose its mirrored shine through workouts and poolside lounging.',
    features: [
      'Interlocking micro-links engineered for snag-free movement',
      'Withstands heavy perspiration and chlorine exposure',
      'Reinforced lobster lock with micro-sparkle charm',
      'Stackable with all SHINY wrist cuffs',
    ],
    antiTarnishCare:
      'Store flat to preserve the fluid alignment of the links. Safe for showers and daily hand sanitizers.',
  },
  {
    id: 'shiny-brac-02',
    name: 'Verona Sculpted Roman Bangle',
    slug: 'verona-sculpted-roman-bangle',
    subtitle: 'Spring-Hinge Minimalist Oval Cuff',
    category: 'bracelets',
    price: 2999,
    originalPrice: 3899,
    badge: 'Best Seller',
    isBestSeller: true,
    isNewArrival: false,
    rating: 5.0,
    reviewsCount: 265,
    stock: 6,
    inStock: true,
    availableSizes: ['6.5" Small', '7.0" Regular'],
    availableColors: ['18K Gold', 'Rose Gold', 'Silver'],
    material: '18K Rich Gold PVD Coating',
    coreMetal: 'High-Tensile 316L Stainless Steel',
    coating: 'Vacuum Ion Plating (10x Standard)',
    waterproofRating: '100% Water, Sweat, Ocean Proof',
    images: [
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1000&q=85',
    ],
    image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1000&q=85',
    description:
      'An architectural oval silhouette engineered to follow the natural contours of your wrist. Concealed tension hinge allows seamless slip-on and secure lock. The ultimate piece of fine anti-tarnish arm candy.',
    features: [
      'Concealed invisible push-release clasp',
      'Zero green marks or metallic scent',
      'Scratch-resistant mirror finish',
      'Oval ergonomic wrist contour',
    ],
    antiTarnishCare:
      'Wipe down with a soft damp cloth. Never requires abrasive silver dips or ultrasonic machines.',
  },
  {
    id: 'shiny-brac-03',
    name: 'Monaco Link Tennis Bracelet',
    slug: 'monaco-link-tennis-bracelet',
    subtitle: 'Bezel-Set Sparkling Zirconia Bracelet',
    category: 'bracelets',
    price: 3199,
    originalPrice: 3999,
    badge: 'New In',
    isBestSeller: false,
    isNewArrival: true,
    rating: 4.9,
    reviewsCount: 92,
    stock: 5,
    inStock: true,
    availableSizes: ['6.5" Small', '7.0" Regular', '7.5" Large'],
    availableColors: ['18K Gold', 'Silver'],
    material: '18K Gold PVD with Brilliant 4mm 5A Stones',
    coreMetal: '316L Stainless Steel',
    coating: 'Bezel-Shield Vapor Plating',
    waterproofRating: 'Shower & Swim Safe',
    images: [
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1000&q=85',
    ],
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1000&q=85',
    hoverImage: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=1000&q=85',
    description:
      'A modern reimagining of the iconic tennis bracelet. Each stone is cradled in an ultra-smooth bezel setting that will not snag on cashmere or silk blouses. Completely waterproof and made for everyday glamour.',
    features: [
      'Double safety clasp with fold-over security clips',
      'Snag-free round bezel setting',
      'Waterproof laboratory-grown diamond alternatives',
      'Solid non-oxidizing 316L link structure',
    ],
    antiTarnishCare:
      'Wash gently with warm soapy water to dislodge cosmetic lotions from behind the stones.',
  },
]

// Query helper utilities
export function getAllProducts(): Product[] {
  return products
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getRelatedProducts(
  currentProductId: string,
  category: ProductCategory,
  limit: number = 4
): Product[] {
  // First match same category, then fallback to other bestsellers
  const normalizedCategory = (category || '').toLowerCase()
  const sameCategory = products.filter(
    (p) => p.id !== currentProductId && p.category.toLowerCase() === normalizedCategory
  )
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit)
  }
  const others = products.filter(
    (p) => p.id !== currentProductId && p.category.toLowerCase() !== normalizedCategory
  )
  return [...sameCategory, ...others].slice(0, limit)
}

export function filterAndSortProducts(
  items: Product[],
  filters: ProductFiltersState
): Product[] {
  let result = [...items]

  // Category filter
  if (filters.category && filters.category !== 'all') {
    result = result.filter((p) => p.category === filters.category)
  }

  // Search filter
  if (filters.searchQuery.trim()) {
    const q = filters.searchQuery.toLowerCase().trim()
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subtitle?.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.features?.some((f) => f.toLowerCase().includes(q))
    )
  }

  // In stock only filter
  if (filters.inStockOnly) {
    result = result.filter((p) => p.stock > 0)
  }

  // New arrivals only filter
  if (filters.onlyNewArrivals) {
    result = result.filter((p) => p.isNewArrival)
  }

  // Best sellers only filter
  if (filters.onlyBestSellers) {
    result = result.filter((p) => p.isBestSeller)
  }

  // Price range filter
  if (filters.priceRange) {
    result = result.filter(
      (p) =>
        p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    )
  }

  // Sorting
  switch (filters.sortBy) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      result.sort((a, b) => b.price - a.price)
      break
    case 'newest':
      result.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0))
      break
    case 'rating':
      result.sort((a, b) => b.rating - a.rating || (b.reviewsCount || 0) - (a.reviewsCount || 0))
      break
    case 'featured':
    default:
      result.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0))
      break
  }

  return result
}
