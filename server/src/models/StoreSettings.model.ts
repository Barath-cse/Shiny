import { Schema, model, Document } from 'mongoose'

export interface IStoreSettings extends Document {
  id: string
  key: string
  storeName: string
  tagline: string
  supportEmail: string
  supportPhone: string
  currency: string
  freeShippingThreshold: number
  standardShippingFee: number
  lowStockThreshold: number
  updatedAt: Date
}

const storeSettingsSchema = new Schema<IStoreSettings>(
  {
    key: {
      type: String,
      default: 'default',
      unique: true,
    },
    storeName: {
      type: String,
      default: 'SHINY Anti-Tarnish Atelier',
      trim: true,
    },
    tagline: {
      type: String,
      default: '18K Vacuum PVD Gold on Surgical Stainless Steel',
      trim: true,
    },
    supportEmail: {
      type: String,
      default: 'concierge@shinyjewellery.com',
      trim: true,
    },
    supportPhone: {
      type: String,
      default: '+91 98765 43210',
      trim: true,
    },
    currency: {
      type: String,
      default: 'INR',
    },
    freeShippingThreshold: {
      type: Number,
      default: 1499,
      min: 0,
    },
    standardShippingFee: {
      type: Number,
      default: 99,
      min: 0,
    },
    lowStockThreshold: {
      type: Number,
      default: 5,
      min: 1,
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
  }
)

export const StoreSettings = model<IStoreSettings>('StoreSettings', storeSettingsSchema)
