import express, { Application, Request, Response } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import cookieParser from 'cookie-parser'
import productRoutes from './routes/product.routes'
import categoryRoutes from './routes/category.routes'
import authRoutes from './routes/auth.routes'
import orderRoutes from './routes/order.routes'
import adminRoutes from './routes/admin.routes'
import { notFound } from './middleware/notFound.middleware'
import { errorHandler } from './middleware/error.middleware'
import { requireAuth, requireAdmin } from './middleware/auth.middleware'
import { uploadImageToCloudinary, validateImageFile } from './config/cloudinary'
import { asyncHandler } from './utils/asyncHandler'

export const createApp = (): Application => {
  const app = express()

  // 1. Security Headers
  app.use(helmet())

  // 2. CORS Configuration
  const allowedOrigins = [
    process.env.CLIENT_URL || 'http://localhost:3000',
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'http://localhost:5173',
    'http://127.0.0.1:5173',
  ]

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
          callback(null, true)
        } else {
          callback(null, true)
        }
      },
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  )

  // 3. HTTP Request Logging
  if (process.env.NODE_ENV !== 'test') {
    app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'))
  }

  // 4. Body & Cookie Parsers
  app.use(cookieParser())
  app.use(express.json({ limit: '10mb' }))
  app.use(express.urlencoded({ extended: true, limit: '10mb' }))

  // 5. API Health Check Endpoint
  app.get('/api/health', (_req: Request, res: Response) => {
    res.status(200).json({
      success: true,
      message: 'SHINY Luxury Jewellery API is operational',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'development',
    })
  })

  // 6. Protected Cloudinary Upload API (Admin only)
  app.post(
    '/api/upload/image',
    requireAuth,
    requireAdmin,
    asyncHandler(async (req: Request, res: Response) => {
      const { image, fileType, fileSize } = req.body

      if (!image) {
        res.status(400).json({ success: false, message: 'Image base64 data or URI is required.' })
        return
      }

      if (fileType && fileSize) {
        const validation = validateImageFile(fileType, fileSize)
        if (!validation.valid) {
          res.status(400).json({ success: false, message: validation.error })
          return
        }
      }

      const uploadResult = await uploadImageToCloudinary(image)
      res.status(201).json({
        success: true,
        message: 'Image uploaded successfully to Cloudinary',
        data: uploadResult,
      })
    })
  )

  // 7. REST API Resource Routes
  app.use('/api/auth', authRoutes)
  app.use('/api/products', productRoutes)
  app.use('/api/categories', categoryRoutes)
  app.use('/api/orders', orderRoutes)
  app.use('/api/admin', adminRoutes)

  // 8. 404 Route Not Found Middleware
  app.use(notFound)

  // 9. Central Error Handler Middleware
  app.use(errorHandler)

  return app
}
