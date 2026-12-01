import { Request, Response } from 'express'
import { productService } from '../services/product.service'
import { asyncHandler } from '../utils/asyncHandler'

export const getProducts = asyncHandler(async (req: Request, res: Response) => {
  const { page, limit, category, search, minPrice, maxPrice, sort, inStockOnly } = req.query as any

  const result = await productService.getProducts({
    page: page ? Number(page) : 1,
    limit: limit ? Number(limit) : 12,
    category,
    search,
    minPrice: minPrice ? Number(minPrice) : undefined,
    maxPrice: maxPrice ? Number(maxPrice) : undefined,
    sort,
    inStockOnly: inStockOnly === 'true' || inStockOnly === true,
  })

  res.status(200).json({
    success: true,
    message: 'Products retrieved successfully',
    data: result.data,
    pagination: result.pagination,
  })
})

export const getProductBySlug = asyncHandler(async (req: Request, res: Response) => {
  const slug = req.params.slug as string
  const product = await productService.getProductBySlug(slug)

  res.status(200).json({
    success: true,
    message: 'Product retrieved successfully',
    data: product,
  })
})

export const createProduct = asyncHandler(async (req: Request, res: Response) => {
  const product = await productService.createProduct(req.body)

  res.status(201).json({
    success: true,
    message: 'Product created successfully',
    data: product,
  })
})

export const updateProduct = asyncHandler(async (req: Request, res: Response) => {
  const id = req.params.id as string
  const product = await productService.updateProduct(id, req.body)

  res.status(200).json({
    success: true,
    message: 'Product updated successfully',
    data: product,
  })
})

export const deleteProduct = asyncHandler(async (req: Request, res: Response) => {
  const id = req.params.id as string
  const product = await productService.deactivateProduct(id)

  res.status(200).json({
    success: true,
    message: 'Product deactivated successfully',
    data: product,
  })
})
