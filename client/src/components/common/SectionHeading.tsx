import React from 'react'
import { cn } from '../../utils/cn'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  titleItalic?: string
  description?: string
  align?: 'left' | 'center' | 'right'
  className?: string
  eyebrowColor?: 'champagne' | 'chocolate'
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  titleItalic,
  description,
  align = 'center',
  className,
  eyebrowColor = 'champagne',
}) => {
  const alignments = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end ml-auto',
  }

  return (
    <div className={cn('flex flex-col max-w-3xl mb-6 sm:mb-10 lg:mb-14', alignments[align], className)}>
      {eyebrow && (
        <div className="flex items-center gap-2 mb-2 sm:mb-3.5">
          <span className="w-5 sm:w-8 h-px bg-champagne-dark" />
          <span
            className={cn(
              'font-sans text-[10px] sm:text-xs tracking-luxury uppercase font-bold',
              eyebrowColor === 'champagne' ? 'text-champagne-dark' : 'text-chocolate'
            )}
          >
            {eyebrow}
          </span>
          <span className="w-5 sm:w-8 h-px bg-champagne-dark" />
        </div>
      )}

      <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl lg:text-[52px] font-normal text-chocolate leading-[1.2] tracking-tight">
        {title}{' '}
        {titleItalic && (
          <span className="italic font-normal font-serif text-chocolate-dark">
            {titleItalic}
          </span>
        )}
      </h2>

      {description && (
        <p className="mt-2 sm:mt-4 font-sans text-xs sm:text-base text-espresso/80 leading-relaxed max-w-2xl font-normal">
          {description}
        </p>
      )}
    </div>
  )
}
