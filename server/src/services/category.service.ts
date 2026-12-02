import { Category, ICategory } from '../models/Category.model'
import { Product } from '../models/Product.model'
import { ApiError } from '../utils/ApiError'
import { isDatabaseConnected } from '../config/database'
import { initialCategories } from '../config/seed'

export interface AdminCategoryItem extends Record<string, any> {
  id: string
  name: string
  slug: string
  description?: string
  image: string
  tagline?: string
  isActive: boolean
  productCount: number
  activeProductCount: number
  createdAt?: Date
  updatedAt?: Date
}

export const categoryService = {
  async getAllCategories(): Promise<ICategory[] | any[]> {
    if (!isDatabaseConnected()) {
      return initialCategories.map((c, idx) => ({ ...c, id: `local-cat-${idx + 1}` }))
    }
    return Category.find({ isActive: true }).sort({ name: 1 })
  },

  async getAdminCategories(): Promise<AdminCategoryItem[]> {
    const [categories, productCounts] = await Promise.all([
      Category.find().sort({ name: 1 }),
      Product.aggregate([
        {
          $group: {
            _id: '$category',
            productCount: { $sum: 1 },
            activeProductCount: {
              $sum: { $cond: [{ $eq: ['$isActive', true] }, 1, 0] },
            },
          },
        },
      ]),
    ])

    const countMap = new Map<string, { productCount: number; activeProductCount: number }>()
    for (const row of productCounts) {
      countMap.set(row._id, {
        productCount: row.productCount,
        activeProductCount: row.activeProductCount,
      })
    }

    return categories.map((cat) => {
      const json = cat.toJSON() as any
      const counts = countMap.get(cat.slug) || { productCount: 0, activeProductCount: 0 }
      return {
        ...json,
        productCount: counts.productCount,
        activeProductCount: counts.activeProductCount,
      }
    })
  },

  async getCategoryBySlug(slug: string): Promise<ICategory | any> {
    if (!isDatabaseConnected()) {
      const local = initialCategories.find((c) => c.slug === slug.toLowerCase().trim())
      if (!local) throw new ApiError(404, `Category '${slug}' not found.`)
      return { ...local, id: local.slug }
    }
    const category = await Category.findOne({ slug: slug.toLowerCase().trim(), isActive: true })
    if (!category) {
      throw new ApiError(404, `Category '${slug}' not found.`)
    }
    return category
  },

  async createCategory(data: Partial<ICategory>): Promise<ICategory> {
    const slug = data.slug?.toLowerCase().trim()
    const existingSlug = await Category.findOne({ slug })
    if (existingSlug) {
      throw new ApiError(409, `Category with slug '${slug}' already exists.`)
    }

    const existingName = await Category.findOne({
      name: { $regex: `^${(data.name || '').trim()}$`, $options: 'i' },
    })
    if (existingName) {
      throw new ApiError(409, `Category '${data.name}' already exists.`)
    }

    return Category.create({ ...data, slug })
  },

  async updateCategory(id: string, data: Partial<ICategory>): Promise<ICategory> {
    const existing = await Category.findById(id)
    if (!existing) {
      throw new ApiError(404, `Category with ID '${id}' not found.`)
    }

    const nextSlug = data.slug?.toLowerCase().trim()
    if (nextSlug && nextSlug !== existing.slug) {
      const duplicate = await Category.findOne({ slug: nextSlug, _id: { $ne: id } })
      if (duplicate) {
        throw new ApiError(409, `Category with slug '${nextSlug}' already exists.`)
      }
      // Keep products linked cleanly if slug is renamed
      await Product.updateMany({ category: existing.slug }, { $set: { category: nextSlug } })
    }

    if (data.isActive === false && existing.isActive) {
      const activeCount = await Product.countDocuments({ category: existing.slug, isActive: true })
      if (activeCount > 0) {
        throw new ApiError(
          409,
          `Cannot deactivate category '${existing.name}' because ${activeCount} active product(s) are assigned to it. Reassign or deactivate those products first.`
        )
      }
    }

    const updated = await Category.findByIdAndUpdate(
      id,
      { $set: { ...data, ...(nextSlug ? { slug: nextSlug } : {}) } },
      { new: true, runValidators: true }
    )
    if (!updated) {
      throw new ApiError(404, `Category with ID '${id}' not found.`)
    }
    return updated
  },

  async deactivateCategory(id: string): Promise<ICategory> {
    const existing = await Category.findById(id)
    if (!existing) {
      throw new ApiError(404, `Category with ID '${id}' not found.`)
    }

    const activeProductsCount = await Product.countDocuments({
      category: existing.slug,
      isActive: true,
    })

    if (activeProductsCount > 0) {
      throw new ApiError(
        409,
        `Cannot deactivate category '${existing.name}' while ${activeProductsCount} active product(s) belong to it. Please reassign or deactivate those products first.`
      )
    }

    const category = await Category.findByIdAndUpdate(id, { isActive: false }, { new: true })
    if (!category) {
      throw new ApiError(404, `Category with ID '${id}' not found.`)
    }
    return category
  },
}
