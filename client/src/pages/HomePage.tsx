import React from 'react'
import { useNavigate } from 'react-router-dom'
import { CategoryGrid } from '../components/home/CategoryGrid'
import { FeaturedCollection } from '../components/home/FeaturedCollection'

export const HomePage: React.FC = () => {
  const navigate = useNavigate()

  const handleSelectCategory = (slug: string) => {
    navigate(`/shop?category=${slug}`)
  }

  return (
    <div className="bg-ivory font-sans">
      {/* 1. Shop By Category (Popular Categories) */}
      <CategoryGrid onSelectCategory={handleSelectCategory} />

      {/* 2. Hallmark Bestsellers (Curated Pieces Grid) */}
      <FeaturedCollection />
    </div>
  )
}
