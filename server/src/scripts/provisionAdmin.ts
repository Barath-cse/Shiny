import dotenv from 'dotenv'
dotenv.config()

import bcrypt from 'bcryptjs'
import { connectDatabase, disconnectDatabase, isDatabaseConnected } from '../config/database'
import { User } from '../models/User.model'

/**
 * Securely provisions or promotes the first administrator account.
 * Credentials must be provided via environment variables (ADMIN_EMAIL & ADMIN_PASSWORD).
 * Never hardcode credentials in source code.
 */
const provisionAdmin = async () => {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  const password = process.env.ADMIN_PASSWORD
  const name = process.env.ADMIN_NAME?.trim() || 'SHINY Administrator'

  if (!email || !password) {
    console.error('[Provision Admin] Missing ADMIN_EMAIL or ADMIN_PASSWORD environment variables.')
    process.exit(1)
  }

  if (password.length < 8) {
    console.error('[Provision Admin] ADMIN_PASSWORD must be at least 8 characters long.')
    process.exit(1)
  }

  await connectDatabase()
  if (!isDatabaseConnected()) {
    console.error('[Provision Admin] Cannot provision admin without a valid MONGODB_URI connection.')
    process.exit(1)
  }

  const passwordHash = await bcrypt.hash(password, 12)
  const existing = await User.findOne({ email })

  if (existing) {
    existing.role = 'admin'
    existing.isActive = true
    existing.passwordHash = passwordHash
    if (process.env.ADMIN_NAME) existing.name = name
    await existing.save()
    console.log(`[Provision Admin] Existing user promoted to admin: ${email}`)
  } else {
    await User.create({
      name,
      email,
      passwordHash,
      role: 'admin',
      isActive: true,
    })
    console.log(`[Provision Admin] Created new administrator account: ${email}`)
  }

  await disconnectDatabase()
}

provisionAdmin().catch((err) => {
  console.error('[Provision Admin Error]', err.message)
  process.exit(1)
})
