import crypto from 'crypto'
import jwt from 'jsonwebtoken'
import { Request, Response, NextFunction } from 'express'
import { User, IUser } from '../models/User.model'
import { ApiError } from '../utils/ApiError'
import { isDatabaseConnected } from '../config/database'

const EPHEMERAL_DEV_SECRET = crypto.randomBytes(32).toString('hex')

export const getJwtSecret = (): string => {
  const configured = process.env.JWT_SECRET?.trim()
  if (configured) return configured
  if (process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET environment variable must be configured in production.')
  }
  return EPHEMERAL_DEV_SECRET
}

export const AUTH_COOKIE_NAME = 'shiny_token'

export interface JwtPayload {
  sub: string
  role: 'customer' | 'admin'
}

export interface AuthenticatedRequest extends Request {
  user?: IUser
}

export const signAuthToken = (user: IUser): string => {
  const payload: JwtPayload = {
    sub: user.id || user._id.toString(),
    role: user.role,
  }
  return jwt.sign(payload, getJwtSecret(), { expiresIn: '7d' })
}

export const getAuthCookieOptions = () => {
  const isProd = process.env.NODE_ENV === 'production'
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: (isProd ? 'none' : 'lax') as 'none' | 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  }
}

export const requireDatabase = (_req: Request, _res: Response, next: NextFunction): void => {
  if (!isDatabaseConnected()) {
    next(new ApiError(503, 'Database is not connected. Configure MONGODB_URI to enable persistent operations.'))
    return
  }
  next()
}

export const requireAuth = async (
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!isDatabaseConnected()) {
      throw new ApiError(503, 'Database is not connected. Authentication requires an active MongoDB connection.')
    }

    const cookieToken = req.cookies?.[AUTH_COOKIE_NAME]
    const authHeader = req.headers.authorization
    const bearerToken =
      authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : undefined

    const token = cookieToken || bearerToken
    if (!token) {
      throw new ApiError(401, 'Authentication required. Please sign in.')
    }

    let decoded: JwtPayload
    try {
      decoded = jwt.verify(token, getJwtSecret()) as JwtPayload
    } catch {
      throw new ApiError(401, 'Your session has expired or is invalid. Please sign in again.')
    }

    const user = await User.findById(decoded.sub)
    if (!user || !user.isActive) {
      throw new ApiError(401, 'Account not found or has been deactivated.')
    }

    req.user = user
    next()
  } catch (error) {
    next(error)
  }
}

export const requireAdmin = (
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): void => {
  if (!req.user) {
    next(new ApiError(401, 'Authentication required.'))
    return
  }

  if (req.user.role !== 'admin') {
    next(new ApiError(403, 'Forbidden: Administrator privileges are required for this action.'))
    return
  }

  next()
}
