import { v2 as cloudinary, UploadApiResponse } from 'cloudinary'

// Initialize Cloudinary with environment variables
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || '',
  api_key: process.env.CLOUDINARY_API_KEY || '',
  api_secret: process.env.CLOUDINARY_API_SECRET || '',
  secure: true,
})

export interface CloudinaryUploadResult {
  url: string
  secureUrl: string
  publicId: string
  format: string
  bytes: number
}

/**
 * Validates jewellery image file properties
 */
export const validateImageFile = (fileType: string, fileSizeInBytes: number): { valid: boolean; error?: string } => {
  const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp']
  const maxSizeBytes = 5 * 1024 * 1024 // 5 MB

  if (!allowedMimeTypes.includes(fileType)) {
    return { valid: false, error: 'Only JPEG, PNG, and WebP images are permitted for jewellery photography.' }
  }

  if (fileSizeInBytes > maxSizeBytes) {
    return { valid: false, error: 'Image size exceeds the 5MB maximum limit.' }
  }

  return { valid: true }
}

/**
 * Uploads an image to Cloudinary in the SHINY products directory
 */
export const uploadImageToCloudinary = async (
  fileBase64OrPath: string,
  folder: string = 'shiny/products'
): Promise<CloudinaryUploadResult> => {
  try {
    const result: UploadApiResponse = await cloudinary.uploader.upload(fileBase64OrPath, {
      folder,
      resource_type: 'image',
      transformation: [
        { quality: 'auto', fetch_format: 'auto' },
        { width: 1400, crop: 'limit' },
      ],
    })

    return {
      url: result.url,
      secureUrl: result.secure_url,
      publicId: result.public_id,
      format: result.format,
      bytes: result.bytes,
    }
  } catch (error: any) {
    console.error('[Cloudinary Upload Error]', error.message)
    throw new Error(`Cloudinary upload failed: ${error.message}`)
  }
}

/**
 * Deletes an image from Cloudinary by its public ID
 */
export const deleteImageFromCloudinary = async (publicId: string): Promise<boolean> => {
  try {
    const result = await cloudinary.uploader.destroy(publicId)
    return result.result === 'ok'
  } catch (error: any) {
    console.error(`[Cloudinary Delete Error for ${publicId}]`, error.message)
    return false
  }
}

export { cloudinary }
