import React from 'react'
import { Droplets, Sparkles, Shield, HeartHandshake } from 'lucide-react'

export const TrustPillars: React.FC = () => {
  const pillars = [
    {
      icon: <Droplets className="w-5 h-5 text-champagne-dark" />,
      title: '100% Shower & Sweat Proof',
      desc: 'Tested through ocean tides, hot yoga, and daily showers without losing color.',
    },
    {
      icon: <Sparkles className="w-5 h-5 text-champagne-dark" />,
      title: '18K Heavy Vacuum PVD Gold',
      desc: 'Proprietary ionic vapor deposition that molecularly bonds gold to surgical steel.',
    },
    {
      icon: <HeartHandshake className="w-5 h-5 text-champagne-dark" />,
      title: 'Zero Green Skin Guarantee',
      desc: 'Free of nickel, brass, and toxic allergens. Completely safe for sensitive skin.',
    },
    {
      icon: <Shield className="w-5 h-5 text-champagne-dark" />,
      title: 'Lifetime Color Warranty',
      desc: 'If your piece ever oxidizes or tarnishes, we replace it immediately.',
    },
  ]

  return (
    <div className="bg-ivory-light/80 border-b border-chocolate/10 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="flex items-start space-x-4 p-3 rounded-none group transition-transform duration-200"
            >
              <div className="w-12 h-12 rounded-full bg-ivory border border-champagne/40 flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-110 group-hover:bg-champagne/15 transition-all">
                {pillar.icon}
              </div>
              <div>
                <h4 className="font-serif text-lg font-medium text-chocolate">
                  {pillar.title}
                </h4>
                <p className="text-sm text-espresso/80 font-sans mt-1 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
