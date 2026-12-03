import dns from 'dns'
import mongoose from 'mongoose'

let isConnected = false

export const isDatabaseConnected = (): boolean => {
  return mongoose.connection.readyState === 1
}

export const connectDatabase = async (): Promise<void> => {
  const uri = process.env.MONGODB_URI

  if (!uri) {
    console.warn('[Database] MONGODB_URI not found in environment variables. Running in decoupled/offline mode.')
    return
  }

  // Mask credentials for clean and safe logging
  const maskedUri = uri.replace(/\/\/([^:]+):([^@]+)@/, '//***:***@')

  try {
    if (isConnected) return

    // On some Windows networks Node c-ares defaults to loopback DNS (127.0.0.1), causing SRV ECONNREFUSED
    if (
      uri.startsWith('mongodb+srv://') &&
      dns.getServers().every((s) => s === '127.0.0.1' || s === '::1')
    ) {
      dns.setServers(['8.8.8.8', '1.1.1.1'])
    }

    mongoose.set('strictQuery', true)

    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
      autoIndex: process.env.NODE_ENV !== 'production',
    })

    isConnected = true
    console.log(`[Database] MongoDB connected successfully to ${maskedUri}`)
  } catch (error: any) {
    console.warn(`[Database] MongoDB connection error: ${error.message}. Backend will operate with local fallback data.`)
  }
}

export const disconnectDatabase = async (): Promise<void> => {
  if (isConnected) {
    await mongoose.disconnect()
    isConnected = false
    console.log('[Database] MongoDB connection closed gracefully.')
  }
}

process.on('SIGINT', async () => {
  await disconnectDatabase()
  process.exit(0)
})

process.on('SIGTERM', async () => {
  await disconnectDatabase()
  process.exit(0)
})
