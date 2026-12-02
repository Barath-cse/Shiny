import mongoose from 'mongoose'
import { Product } from '../models/Product.model'
import { Category } from '../models/Category.model'

export const initialCategories = [
  {
    name: 'Rings',
    slug: 'rings',
    tagline: 'Waterproof bands & signets',
    description: 'Sculptural croissant bands, eternity rings, and signets crafted for daily handwashing and lotions.',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
    isActive: true,
  },
  {
    name: 'Necklaces',
    slug: 'necklaces',
    tagline: 'Chains that never tarnish',
    description: 'Liquid snake chains, paperclip links, and Roman medallions engineered with 18K vacuum PVD gold.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    isActive: true,
  },
  {
    name: 'Earrings',
    slug: 'earrings',
    tagline: 'Sensitive ear hoops & studs',
    description: 'Featherweight hoops and sleeper huggies designed from surgical steel to protect sensitive skin 24/7.',
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80',
    isActive: true,
  },
  {
    name: 'Bracelets',
    slug: 'bracelets',
    tagline: 'Shower-proof luxury cuffs',
    description: 'Solid bangles and herringbone link chains designed to be worn without ever removing.',
    image: 'https://images.unsplash.com/photo-1611591475879-11c5d0ce180e?auto=format&fit=crop&w=800&q=80',
    isActive: true,
  },
]

export const initialProducts = [
  {
    name: 'Aura Croissant Dome Ring',
    slug: 'aura-croissant-dome-ring',
    subtitle: 'Signature Sculpted Statement Band',
    category: 'rings',
    price: 1899,
    originalPrice: 2499,
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.9,
    reviewCount: 312,
    stock: 14,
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
    ],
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
    isActive: true,
  },
  {
    name: 'Éternelle Pavé Eternity Ring',
    slug: 'eternelle-pave-eternity-ring',
    subtitle: 'Flawless 5A Lab Zirconia Band',
    category: 'rings',
    price: 2199,
    originalPrice: 2899,
    isBestSeller: false,
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 142,
    stock: 9,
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
    description:
      'An unbroken circle of diamond-grade fire. Each stone is individually prong-set within our anti-tarnish steel architecture, allowing you to wash your hands and wear lotions without clouding the stones.',
    features: [
      'Micro-prong settings that securely lock stones in place',
      'Resistant to discoloration from hand sanitizers and soaps',
      'Slim profile perfect for stacking with solitaire bands',
      'Non-tarnish 18K protective finish',
    ],
    isActive: true,
  },
  {
    name: 'Soleil Roman Medallion Necklace',
    slug: 'soleil-roman-medallion-necklace',
    subtitle: 'Ancient Celestial Coin Pendant',
    category: 'necklaces',
    price: 2699,
    originalPrice: 3499,
    isBestSeller: true,
    isNewArrival: false,
    rating: 5.0,
    reviewCount: 428,
    stock: 18,
    availableSizes: ['45cm + 5cm Extender'],
    availableColors: ['18K Gold'],
    material: 'Heavy 18K PVD Gold on Surgical Steel',
    coreMetal: '316L Surgical Stainless Steel',
    coating: 'Ultra-Dense Vacuum Deposition Layer',
    waterproofRating: '100% Shower, Ocean & Workout Proof',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1611591475879-11c5d0ce180e?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'Inspired by antique Roman coinage discovered along the Mediterranean coast. Suspended from an ultra-durable diamond-cut wheat chain that resists kinks and snaps.',
    features: [
      'Reversible coin design with relief sunburst on obverse',
      'Heavy 18K PVD coating impervious to sweat and perfume',
      'Secure lobster claw clasp with 5cm micro-adjusting extender',
      'Never discolors the neck or tarnishes in hot showers',
    ],
    isActive: true,
  },
  {
    name: 'Liquid Silk Snake Chain',
    slug: 'liquid-silk-snake-chain',
    subtitle: 'Seamless High-Gleam Collar',
    category: 'necklaces',
    price: 1999,
    originalPrice: 2499,
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.8,
    reviewCount: 289,
    stock: 22,
    availableSizes: ['40cm', '45cm', '50cm'],
    availableColors: ['18K Gold', 'Silver'],
    material: '18K PVD Gold on 316L Surgical Steel',
    coreMetal: '316L Stainless Steel',
    coating: 'Mirror-Finish Vacuum PVD',
    waterproofRating: 'Shower & Sweat Resistant',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'Silky, fluid, and brilliantly reflective. Engineered with micro-woven steel links that drape like liquid gold across the collarbone without pinching delicate skin or pulling hair.',
    features: [
      'Micro-engineered seamless link construction',
      'Zero hair-snagging contour design',
      'Tested to withstand perfume, ocean brine, and workout sweat',
      'Stays untarnished and brilliant year-round',
    ],
    isActive: true,
  },
  {
    name: 'Goutte Teardrop Bold Hoops',
    slug: 'goutte-teardrop-bold-hoops',
    subtitle: 'Ultra-Lightweight Statement Drops',
    category: 'earrings',
    price: 1799,
    originalPrice: 2299,
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.9,
    reviewCount: 512,
    stock: 15,
    availableSizes: ['Medium (25mm)', 'Large (32mm)'],
    availableColors: ['18K Gold', 'Silver'],
    material: 'Hollow-Core 316L Steel with 18K PVD Gold',
    coreMetal: '316L Hypoallergenic Stainless Steel',
    coating: '18K Hard Vacuum PVD',
    waterproofRating: 'Safe for Daily Wear & Showering',
    images: [
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'The viral French silhouette reimagined for sensitive ears. Created with a feather-light hollow interior so you can wear the bold statement look all day without earlobe fatigue.',
    features: [
      'Featherweight hollow architecture weighs only 4.2g per hoop',
      '100% hypoallergenic surgical steel posts protect sensitive ears',
      'Secure click-top bar closure',
      'Will not turn green from hair oils, showers, or chlorine',
    ],
    isActive: true,
  },
  {
    name: 'Aurelia Ribbed Bangle Cuff',
    slug: 'aurelia-ribbed-bangle-cuff',
    subtitle: 'Sculptural Hinge Wristband',
    category: 'bracelets',
    price: 2499,
    originalPrice: 3299,
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.9,
    reviewCount: 204,
    stock: 11,
    availableSizes: ['Standard (fits 15-18cm wrist)'],
    availableColors: ['18K Gold'],
    material: 'Solid 316L Stainless Steel with 18K PVD Gold',
    coreMetal: '316L Solid Stainless Steel',
    coating: 'Anti-Scratch 18K PVD Plating',
    waterproofRating: '100% Waterproof & Gym Proof',
    images: [
      'https://images.unsplash.com/photo-1611591475879-11c5d0ce180e?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85',
    ],
    description:
      'A commanding ribbed cuff bracelet with a hidden interior spring hinge. Engineered to stay on your wrist 24/7 through showers, swims, and workouts.',
    features: [
      'Concealed spring-action push clasp for one-handed wear',
      'Solid steel construction prevents dents or bending',
      'Triple-layer PVD finish that resists scratches from laptop desks',
      'Hypoallergenic and nickel-free',
    ],
    isActive: true,
  },
]

export const seedInitialData = async (): Promise<void> => {
  if (mongoose.connection.readyState !== 1) {
    return
  }

  try {
    const categoryCount = await Category.countDocuments()
    if (categoryCount === 0) {
      await Category.insertMany(initialCategories)
      console.log('[Seed] Inserted initial 4 categories into MongoDB.')
    }

    const productCount = await Product.countDocuments()
    if (productCount === 0) {
      await Product.insertMany(initialProducts)
      console.log(`[Seed] Inserted initial ${initialProducts.length} anti-tarnish jewellery products into MongoDB.`)
    }
  } catch (err: any) {
    console.warn('[Seed Warning]', err.message)
  }
}
