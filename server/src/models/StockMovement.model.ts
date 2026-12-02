import { Schema, model, Document, Types } from 'mongoose'

export interface IStockMovement extends Document {
  id: string
  product: Types.ObjectId
  productName: string
  previousStock: number
  newStock: number
  changeAmount: number
  reason: string
  changedBy?: Types.ObjectId
  changedByEmail?: string
  createdAt: Date
}

const stockMovementSchema = new Schema<IStockMovement>(
  {
    product: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
      index: true,
    },
    productName: {
      type: String,
      required: true,
      trim: true,
    },
    previousStock: {
      type: Number,
      required: true,
      min: 0,
    },
    newStock: {
      type: Number,
      required: true,
      min: 0,
    },
    changeAmount: {
      type: Number,
      required: true,
    },
    reason: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    changedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    changedByEmail: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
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

export const StockMovement = model<IStockMovement>('StockMovement', stockMovementSchema)
