import dotenv from 'dotenv'
dotenv.config()

import { createApp } from './app'
import { connectDatabase } from './config/database'
import { seedInitialData } from './config/seed'

const PORT = process.env.PORT || 5000

const startServer = async () => {
  // Connect to MongoDB Atlas
  await connectDatabase()

  // Automatically seed initial 14 luxury products and 4 categories if collection is empty
  await seedInitialData()

  const app = createApp()

  const server = app.listen(PORT, () => {
    console.log(`\n✨ ========================================================`)
    console.log(`✨ SHINY Luxury Anti-Tarnish Jewellery API running`)
    console.log(`✨ Port:        http://localhost:${PORT}`)
    console.log(`✨ Health:      http://localhost:${PORT}/api/health`)
    console.log(`✨ Products:    http://localhost:${PORT}/api/products`)
    console.log(`✨ Categories:  http://localhost:${PORT}/api/categories`)
    console.log(`✨ Environment: ${process.env.NODE_ENV || 'development'}`)
    console.log(`✨ ========================================================\n`)
  })

  // Prevent uncaught errors from crashing without logs
  process.on('unhandledRejection', (err: any) => {
    console.error('[Server Unhandled Rejection]', err.message)
  })

  process.on('uncaughtException', (err: any) => {
    console.error('[Server Uncaught Exception]', err.message)
  })

  return server
}

startServer()
