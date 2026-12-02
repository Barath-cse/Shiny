import { Schema, model, Document, Types } from 'mongoose'

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded'

export interface IOrderItem {
  product?: Types.ObjectId
  productId: string
  name: string
  slug?: string
  price: number
  quantity: number
  selectedSize?: string
  selectedColor?: string
  image: string
  category?: string
}

export interface IStatusHistoryEntry {
  status: OrderStatus
  changedBy?: Types.ObjectId
  changedByEmail?: string
  note?: string
  changedAt: Date
}

export interface IOrder extends Document {
  id: string
  orderNumber: string
  customer?: Types.ObjectId
  customerName: string
  customerEmail: string
  customerPhone: string
  items: IOrderItem[]
  subtotal: number
  shipping: number
  discount: number
  total: number
  promoCode?: string
  shippingAddress: {
    fullName: string
    addressLine1: string
    addressLine2?: string
    city: string
    state: string
    postalCode: string
    phone: string
  }
  paymentMethod: string
  paymentStatus: PaymentStatus
  paymentReference?: string
  status: OrderStatus
  trackingNumber?: string
  carrier?: string
  estimatedDelivery?: string
  statusHistory: IStatusHistoryEntry[]
  createdAt: Date
  updatedAt: Date
}

export const ORDER_ALLOWED_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  pending: ['processing', 'cancelled'],
  processing: ['shipped', 'cancelled'],
  shipped: ['delivered'],
  delivered: [],
  cancelled: [],
}

const orderItemSchema = new Schema<IOrderItem>(
  {
    product: { type: Schema.Types.ObjectId, ref: 'Product' },
    productId: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    slug: { type: String, trim: true },
    price: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1 },
    selectedSize: { type: String, trim: true },
    selectedColor: { type: String, trim: true },
    image: { type: String, default: '' },
    category: { type: String, trim: true },
  },
  { _id: false }
)

const statusHistorySchema = new Schema<IStatusHistoryEntry>(
  {
    status: {
      type: String,
      enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
      required: true,
    },
    changedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    changedByEmail: { type: String, trim: true },
    note: { type: String, trim: true },
    changedAt: { type: Date, default: Date.now },
  },
  { _id: false }
)

const orderSchema = new Schema<IOrder>(
  {
    orderNumber: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    customer: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      index: true,
    },
    customerName: { type: String, required: true, trim: true },
    customerEmail: { type: String, required: true, lowercase: true, trim: true, index: true },
    customerPhone: { type: String, required: true, trim: true },
    items: {
      type: [orderItemSchema],
      required: true,
      validate: {
        validator: (v: IOrderItem[]) => Array.isArray(v) && v.length > 0,
        message: 'Order must contain at least one item.',
      },
    },
    subtotal: { type: Number, required: true, min: 0 },
    shipping: { type: Number, required: true, min: 0, default: 0 },
    discount: { type: Number, required: true, min: 0, default: 0 },
    total: { type: Number, required: true, min: 0 },
    promoCode: { type: String, trim: true, uppercase: true },
    shippingAddress: {
      fullName: { type: String, required: true, trim: true },
      addressLine1: { type: String, required: true, trim: true },
      addressLine2: { type: String, trim: true },
      city: { type: String, required: true, trim: true },
      state: { type: String, required: true, trim: true },
      postalCode: { type: String, required: true, trim: true },
      phone: { type: String, required: true, trim: true },
    },
    paymentMethod: { type: String, required: true, trim: true },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending',
      index: true,
    },
    paymentReference: { type: String, trim: true },
    status: {
      type: String,
      enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
      default: 'pending',
      index: true,
    },
    trackingNumber: { type: String, trim: true },
    carrier: { type: String, trim: true },
    estimatedDelivery: { type: String, trim: true },
    statusHistory: {
      type: [statusHistorySchema],
      default: [],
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

export const Order = model<IOrder>('Order', orderSchema)
