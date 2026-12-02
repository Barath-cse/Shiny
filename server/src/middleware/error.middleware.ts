import { Request, Response, NextFunction } from 'express'
import { ZodError } from 'zod'
import { ApiError } from '../utils/ApiError'

export const errorHandler = (
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  let statusCode = err.statusCode || 500
  let message = err.message || 'Internal Server Error'
  let errors = err.errors

  // Handle Zod Validation Errors
  if (err instanceof ZodError) {
    statusCode = 400
    message = 'Validation failed'
    errors = err.errors.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    }))
  }

  // Handle Mongoose Duplicate Key Error (E11000)
  if (err.code === 11000) {
    statusCode = 409
    const field = Object.keys(err.keyValue || {})[0] || 'field'
    message =
      field === 'email'
        ? 'An account with this email address already exists.'
        : `Duplicate value entered for ${field}. Please use another unique value.`
  }

  // Handle Mongoose CastError (invalid ObjectId or type)
  if (err.name === 'CastError') {
    statusCode = 400
    message = `Resource not found with id of ${err.value}`
  }

  // Hide internal server error traces in production
  if (statusCode === 500 && process.env.NODE_ENV === 'production') {
    message = 'An unexpected server error occurred. Please try again later.'
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(errors && { errors }),
  })
}
