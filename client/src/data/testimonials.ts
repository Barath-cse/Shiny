import { Testimonial } from '../types'

export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    author: 'Camille Laurent',
    location: 'Paris, France',
    rating: 5,
    title: 'Worn every single day in the shower for 14 months. Not a trace of tarnish.',
    quote: 'I was endlessly frustrated by high-street jewellery turning black and leaving repulsive green stains on my skin within two weeks. I bought the Soleil Medallion over a year ago—I run in it, swim in Biarritz ocean water, and sleep in it. It still shines like 18k solid gold right out of the box. Truly miraculous.',
    productPurchased: 'Soleil Medallion Snake Chain',
    verifiedBuyer: true,
    durationWorn: '14 Months of Daily Wear',
  },
  {
    id: 'test-2',
    author: 'Elena Vance-Ross',
    location: 'New York, NY',
    rating: 5,
    title: 'Finally, hoops that sensitive ears can actually sleep in.',
    quote: 'My earlobes react violently to copper or nickel within an hour. The Siren Teardrop hoops are practically weightless and made of surgical grade steel with real PVD gold. I haven’t taken them off in four months. The design looks straight off a Milan runway.',
    productPurchased: 'Siren Teardrop Statement Hoops',
    verifiedBuyer: true,
    durationWorn: '4 Months Continuous Wear',
  },
  {
    id: 'test-3',
    author: 'Aria Montgomery',
    location: 'London, UK',
    rating: 5,
    title: 'Survives heavy gym workouts and hot yoga with zero discoloration.',
    quote: 'Sweat used to destroy every gold ring I owned. The Aura Croissant dome ring has survived 5-day-a-week weight lifting, frequent hand sanitizing, and steam rooms. The gold luster is completely intact. Worth every single penny.',
    productPurchased: 'Aura Croissant Dome Ring',
    verifiedBuyer: true,
    durationWorn: '9 Months Continuous Wear',
  },
]

export const brandStats = [
  { value: '100%', label: 'Waterproof Guarantee', desc: 'Shower, swim & workout safe' },
  { value: '18K', label: 'Real Gold Deposition', desc: '10x thicker than regular flash plating' },
  { value: '316L', label: 'Surgical Steel Core', desc: 'Hypoallergenic & non-reactive' },
  { value: '50,000+', label: 'Delighted Wearers', desc: 'Never turning skin green since day one' },
]

