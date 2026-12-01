import { Category, ICategory } from '../models/Category.model'
import { ApiError } from '../utils/ApiError'

export const categoryService = {
  async getAllCategories(): Promise<ICategory[]> {
    return Category.find({ isActive: true }).sort({ name: 1 })
  },

  async getCategoryBySlug(slug: string): Promise<ICategory> {
    const category = await Category.findOne({ slug: slug.toLowerCase().trim(), isActive: true })
    if (!category) {
      throw new ApiError(404, `Category '${slug}' not found.`)
    }
    return category
  },

  async createCategory(data: Partial<ICategory>): Promise<ICategory> {
    const existing = await Category.findOne({ slug: data.slug })
    if (existing) {
      throw new ApiError(409, `Category with slug '${data.slug}' already exists.`)
    }
    return Category.create(data)
  },

  async updateCategory(id: string, data: Partial<ICategory>): Promise<ICategory> {
    const updated = await Category.findByIdAndUpdate(id, { $set: data }, { new: true, runValidators: true })
    if (!updated) {
      throw new ApiError(404, `Category with ID '${id}' not found.`)
    }
    return updated
  },

  async deactivateCategory(id: string): Promise<ICategory> {
    const category = await Category.findByIdAndUpdate(id, { isActive: false }, { new: true })
    if (!category) {
      throw new ApiError(404, `Category with ID '${id}' not found.`)
    }
    return category
  },
}
