import { Schema, model, Document } from 'mongoose'

export type UserRole = 'customer' | 'admin'

export interface ISavedAddress {
  id: string
  flatNo: string
  street: string
  city: string
  state: string
  pinCode: string
  label?: string
  isDefault: boolean
}

export interface IUser extends Document {
  id: string
  name: string
  email: string
  phone?: string
  passwordHash: string
  role: UserRole
  isActive: boolean
  lastLoginAt?: Date
  savedAddresses?: ISavedAddress[]
  resetPasswordTokenHash?: string
  resetPasswordExpiresAt?: Date
  createdAt: Date
  updatedAt: Date
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, 'Full name is required.'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters.'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required.'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: [true, 'Password hash is required.'],
      select: false,
    },
    role: {
      type: String,
      enum: ['customer', 'admin'],
      default: 'customer',
      index: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    lastLoginAt: {
      type: Date,
    },
    savedAddresses: [
      {
        id: { type: String, required: true },
        flatNo: { type: String, required: true, trim: true },
        street: { type: String, required: true, trim: true },
        city: { type: String, required: true, trim: true },
        state: { type: String, required: true, trim: true },
        pinCode: { type: String, required: true, trim: true },
        label: { type: String, trim: true, default: 'Home' },
        isDefault: { type: Boolean, default: false },
      },
    ],
    resetPasswordTokenHash: {
      type: String,
      select: false,
    },
    resetPasswordExpiresAt: {
      type: Date,
      select: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (_doc, ret: any) => {
        ret.id = ret._id ? ret._id.toString() : ret.id
        delete ret.passwordHash
        delete ret.resetPasswordTokenHash
        delete ret.resetPasswordExpiresAt
        delete ret.__v
        return ret
      },
    },
    toObject: {
      virtuals: true,
      transform: (_doc, ret: any) => {
        ret.id = ret._id ? ret._id.toString() : ret.id
        delete ret.passwordHash
        delete ret.resetPasswordTokenHash
        delete ret.resetPasswordExpiresAt
        delete ret.__v
        return ret
      },
    },
  }
)

export const User = model<IUser>('User', userSchema)
