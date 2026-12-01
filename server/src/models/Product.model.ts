import { Schema, model, Document } from 'mongoose'

export interface IProduct extends Document {
  id: string
  name: string
  slug: string
  description: string
  category: 'rings' | 'necklaces' | 'earrings' | 'bracelets' | string
  price: number
  originalPrice?: number
  images: string[]
  material: string
  availableSizes: string[]
  availableColors: string[]
  stock: number
  isNewArrival: boolean
  isBestSeller: boolean
  rating: number
  reviewCount: number
  isActive: boolean
  subtitle?: string
  features?: string[]
  antiTarnishCare?: string
  coreMetal?: string
  coating?: string
  waterproofRating?: string
  createdAt: Date
  updatedAt: Date
}

const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: [true, 'Product name is required.'],
      trim: true,
      maxlength: [140, 'Product name cannot exceed 140 characters.'],
    },
    slug: {
      type: String,
      required: [true, 'Product slug is required.'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    description: {
      type: String,
      required: [true, 'Product description is required.'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required.'],
      lowercase: true,
      trim: true,
      index: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required.'],
      min: [0, 'Price cannot be negative.'],
    },
    originalPrice: {
      type: Number,
      min: [0, 'Original price cannot be negative.'],
    },
    images: {
      type: [String],
      required: [true, 'At least one product image is required.'],
      validate: {
        validator: (v: string[]) => Array.isArray(v) && v.length > 0,
        message: 'Product must have at least one image.',
      },
    },
    material: {
      type: String,
      default: '18K PVD Gold on 316L Surgical Grade Steel',
      trim: true,
    },
    availableSizes: {
      type: [String],
      default: ['Regular'],
    },
    availableColors: {
      type: [String],
      default: ['18K Gold'],
    },
    stock: {
      type: Number,
      required: [true, 'Stock quantity is required.'],
      min: [0, 'Stock cannot be negative.'],
      default: 0,
    },
    isNewArrival: {
      type: Boolean,
      default: false,
      index: true,
    },
    isBestSeller: {
      type: Boolean,
      default: false,
      index: true,
    },
    rating: {
      type: Number,
      default: 5.0,
      min: [0, 'Rating cannot be less than 0.'],
      max: [5, 'Rating cannot exceed 5.'],
    },
    reviewCount: {
      type: Number,
      default: 0,
      min: [0, 'Review count cannot be negative.'],
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    subtitle: {
      type: String,
      trim: true,
    },
    features: {
      type: [String],
      default: [],
    },
    antiTarnishCare: {
      type: String,
      trim: true,
    },
    coreMetal: {
      type: String,
      default: '316L Surgical Stainless Steel',
    },
    coating: {
      type: String,
      default: '18K Vacuum PVD Gold',
    },
    waterproofRating: {
      type: String,
      default: '100% Shower, Pool & Gym Proof',
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (_doc, ret: any) => {
        ret.id = ret._id ? ret._id.toString() : ret.id
        delete ret.__v
        return ret
      },
    },
    toObject: {
      virtuals: true,
      transform: (_doc, ret: any) => {
        ret.id = ret._id ? ret._id.toString() : ret.id
        delete ret.__v
        return ret
      },
    },
  }
)

// Compound search index for fast keyword lookup
productSchema.index({ name: 'text', description: 'text', subtitle: 'text' })

export const Product = model<IProduct>('Product', productSchema)
