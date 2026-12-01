import React from 'react'
import { X, Ruler } from 'lucide-react'
import { ProductCategory } from '../../types'

interface SizeGuideModalProps {
  isOpen: boolean
  onClose: () => void
  category?: ProductCategory
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({
  isOpen,
  onClose,
  category = 'rings',
}) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div onClick={onClose} className="fixed inset-0 bg-espresso/60 backdrop-blur-sm" />

      <div className="relative w-full max-w-xl bg-ivory border border-champagne/40 shadow-luxury-lg z-10 p-6 sm:p-8">
        <div className="flex items-center justify-between pb-4 border-b border-chocolate/15 mb-6">
          <div className="flex items-center gap-2.5">
            <Ruler className="w-5 h-5 text-champagne-dark" />
            <h3 className="font-serif text-2xl text-chocolate font-normal">
              {category === 'rings' ? 'Ring Sizing Guide' : 'Jewellery Dimension Guide'}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close size guide"
            className="p-1.5 text-chocolate hover:text-champagne-dark"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {category === 'rings' ? (
          <div className="space-y-4 text-xs sm:text-sm text-espresso/80 font-sans">
            <p className="leading-relaxed">
              To find your accurate ring size, wrap a narrow strip of paper or string around the base of the finger you intend to wear the ring on. Mark the spot where it overlaps and measure the millimeters.
            </p>

            <div className="overflow-x-auto mt-4">
              <table className="w-full text-left border border-chocolate/15 text-xs sm:text-sm min-w-[280px]">
                <thead>
                  <tr className="bg-chocolate text-ivory font-bold uppercase tracking-wider">
                    <th className="p-2.5">US Size</th>
                    <th className="p-2.5">Inside Circumference</th>
                    <th className="p-2.5">Indian / UK Size</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-chocolate/10 bg-ivory-light/40">
                  <tr><td className="p-2.5 font-bold">Size 5</td><td className="p-2.5">49.3 mm</td><td className="p-2.5">J ½</td></tr>
                  <tr><td className="p-2.5 font-bold">Size 6</td><td className="p-2.5">51.9 mm</td><td className="p-2.5">L ½</td></tr>
                  <tr><td className="p-2.5 font-bold">Size 7</td><td className="p-2.5">54.4 mm</td><td className="p-2.5">N ½</td></tr>
                  <tr><td className="p-2.5 font-bold">Size 8</td><td className="p-2.5">57.0 mm</td><td className="p-2.5">P ½</td></tr>
                  <tr><td className="p-2.5 font-bold">Size 9</td><td className="p-2.5">59.5 mm</td><td className="p-2.5">R ½</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="space-y-3 text-xs sm:text-sm text-espresso/80 font-sans">
            <p><strong>Necklaces:</strong></p>
            <ul className="list-disc pl-5 space-y-1 text-xs">
              <li><strong>16" Choker:</strong> Sits snugly against the base of the throat.</li>
              <li><strong>18" Standard:</strong> Rests on the collarbone; the most popular universal length.</li>
              <li><strong>20" Layering:</strong> Hangs slightly below collarbone; ideal for medallions and coin pendants.</li>
            </ul>
            <p className="pt-2"><strong>Bracelets:</strong></p>
            <ul className="list-disc pl-5 space-y-1 text-xs">
              <li><strong>6.5" Small:</strong> For petite wrists under 6 inches.</li>
              <li><strong>7.0" Regular:</strong> Universal standard women's wrist sizing.</li>
              <li><strong>7.5" Large:</strong> Comfortable looser drape.</li>
            </ul>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-chocolate/15 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-chocolate text-ivory text-xs uppercase font-bold tracking-wider"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  )
}
