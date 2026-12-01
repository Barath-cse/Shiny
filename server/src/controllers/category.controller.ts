import { Request, Response } from 'express'
import { categoryService } from '../services/category.service'
import { asyncHandler } from '../utils/asyncHandler'

export const getCategories = asyncHandler(async (_req: Request, res: Response) => {
  const categories = await categoryService.getAllCategories()

  res.status(200).json({
    success: true,
    message: 'Categories retrieved successfully',
    data: categories,
  })
})

export const getCategoryBySlug = asyncHandler(async (req: Request, res: Response) => {
  const slug = req.params.slug as string
  const category = await categoryService.getCategoryBySlug(slug)

  res.status(200).json({
    success: true,
    message: 'Category retrieved successfully',
    data: category,
  })
})

export const createCategory = asyncHandler(async (req: Request, res: Response) => {
  const category = await categoryService.createCategory(req.body)

  res.status(201).json({
    success: true,
    message: 'Category created successfully',
    data: category,
  })
})

export const updateCategory = asyncHandler(async (req: Request, res: Response) => {
  const id = req.params.id as string
  const category = await categoryService.updateCategory(id, req.body)

  res.status(200).json({
    success: true,
    message: 'Category updated successfully',
    data: category,
  })
})

export const deleteCategory = asyncHandler(async (req: Request, res: Response) => {
  const id = req.params.id as string
  const category = await categoryService.deactivateCategory(id)

  res.status(200).json({
    success: true,
    message: 'Category deactivated successfully',
    data: category,
  })
})
