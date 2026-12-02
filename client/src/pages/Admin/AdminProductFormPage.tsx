import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Upload, Plus, X, Loader2, Save, AlertCircle } from 'lucide-react'
import { adminService, AdminCategory } from '../../services/adminService'
import { useNotification } from '../../context/NotificationContext'

export const AdminProductFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const { showToast } = useNotification()

  const [categories, setCategories] = useState<AdminCategory[]>([])
  const [isLoading, setIsLoading] = useState(isEdit)
  const [isSaving, setIsSaving] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [category, setCategory] = useState('rings')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [originalPrice, setOriginalPrice] = useState('')
  const [material, setMaterial] = useState('18K PVD Gold on 316L Surgical Grade Steel')
  const [sizesInput, setSizesInput] = useState('Regular')
  const [colorsInput, setColorsInput] = useState('18K Gold')
  const [stock, setStock] = useState('10')
  const [isBestSeller, setIsBestSeller] = useState(false)
  const [isNewArrival, setIsNewArrival] = useState(false)
  const [isActive, setIsActive] = useState(true)
  const [images, setImages] = useState<string[]>([])
  const [manualImageUrl, setManualImageUrl] = useState('')

  useEffect(() => {
    adminService
      .getCategories()
      .then((cats) => {
        const active = cats.filter((c) => c.isActive)
        setCategories(active.length > 0 ? active : cats)
        if (!isEdit && active.length > 0) {
          setCategory(active[0].slug)
        }
      })
      .catch(() => {})
  }, [isEdit])

  useEffect(() => {
    if (!isEdit || !id) return
    setIsLoading(true)
    adminService
      .getProductById(id)
      .then((prod) => {
        setName(prod.name)
        setSlug(prod.slug)
        setSubtitle(prod.subtitle || '')
        setCategory(prod.category)
        setDescription(prod.description)
        setPrice(String(prod.price))
        setOriginalPrice(prod.originalPrice ? String(prod.originalPrice) : '')
        setMaterial(prod.material || '')
        setSizesInput((prod.availableSizes || []).join(', '))
        setColorsInput((prod.availableColors || []).join(', '))
        setStock(String(prod.stock))
        setIsBestSeller(Boolean(prod.isBestSeller))
        setIsNewArrival(Boolean(prod.isNewArrival))
        setIsActive(prod.isActive !== false)
        setImages(prod.images || [])
      })
      .catch((err) => setError(err.message || 'Unable to load product.'))
      .finally(() => setIsLoading(false))
  }, [id, isEdit])

  const autoSlug = (val: string) =>
    val
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return

    setIsUploading(true)
    setError(null)

    try {
      const uploadedUrls: string[] = []
      for (const file of files) {
        const base64 = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader()
          reader.onload = () => resolve(String(reader.result))
          reader.onerror = reject
          reader.readAsDataURL(file)
        })
        const res = await adminService.uploadImage(base64, file.type, file.size)
        uploadedUrls.push(res.secureUrl || res.url)
      }
      setImages((prev) => [...prev, ...uploadedUrls])
      showToast({ title: 'Images Uploaded', message: `${uploadedUrls.length} image(s) uploaded to Cloudinary.` })
    } catch (err: any) {
      setError(err.message || 'Image upload failed. Verify Cloudinary configuration.')
    } finally {
      setIsUploading(false)
      e.target.value = ''
    }
  }

  const handleAddManualUrl = () => {
    const trimmed = manualImageUrl.trim()
    if (!trimmed) return
    try {
      new URL(trimmed)
      setImages((prev) => [...prev, trimmed])
      setManualImageUrl('')
    } catch {
      setError('Please enter a valid image URL.')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (name.trim().length < 2) return setError('Product name must be at least 2 characters.')
    if (!/^[a-z0-9-]+$/.test(slug.trim())) return setError('Slug must contain only lowercase letters, numbers, and hyphens.')
    if (description.trim().length < 10) return setError('Description must be at least 10 characters.')
    const parsedPrice = Number(price)
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) return setError('Price must be greater than 0.')
    const parsedOrig = originalPrice ? Number(originalPrice) : undefined
    if (parsedOrig !== undefined && parsedOrig <= 0) return setError('Original price must be positive.')
    const parsedStock = Number(stock)
    if (!Number.isInteger(parsedStock) || parsedStock < 0) return setError('Stock must be a non-negative integer.')
    if (images.length === 0) return setError('At least one product image is required.')

    const payload = {
      name: name.trim(),
      slug: slug.trim(),
      subtitle: subtitle.trim() || undefined,
      category,
      description: description.trim(),
      price: parsedPrice,
      ...(parsedOrig ? { originalPrice: parsedOrig } : {}),
      material: material.trim(),
      availableSizes: sizesInput.split(',').map((s) => s.trim()).filter(Boolean),
      availableColors: colorsInput.split(',').map((c) => c.trim()).filter(Boolean),
      stock: parsedStock,
      isBestSeller,
      isNewArrival,
      ...(isEdit ? { isActive } : {}),
      images,
    }

    setIsSaving(true)
    try {
      if (isEdit && id) {
        await adminService.updateProduct(id, payload)
        showToast({ title: 'Product Updated', message: `${payload.name} saved.` })
      } else {
        await adminService.createProduct(payload)
        showToast({ title: 'Product Created', message: `${payload.name} added to catalogue.` })
      }
      navigate('/admin/products')
    } catch (err: any) {
      setError(err.message || 'Unable to save product.')
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="py-20 flex justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-chocolate" />
      </div>
    )
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <Link
            to="/admin/products"
            className="inline-flex items-center gap-1.5 text-xs uppercase font-bold tracking-wider text-espresso/60 hover:text-chocolate mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Products</span>
          </Link>
          <h1 className="font-serif text-2xl sm:text-3xl text-chocolate font-normal">
            {isEdit ? 'Edit Jewellery Product' : 'Add New Jewellery Product'}
          </h1>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-ivory-light border border-chocolate/15 p-5 sm:p-7 shadow-subtle space-y-5 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1.5">Product Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (!isEdit) setSlug(autoSlug(e.target.value))
              }}
              className="w-full px-3 py-2.5 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none focus:border-chocolate"
            />
          </div>

          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1.5">URL Slug *</label>
            <input
              type="text"
              required
              value={slug}
              onChange={(e) => setSlug(e.target.value.toLowerCase())}
              className="w-full px-3 py-2.5 bg-ivory border border-chocolate/20 text-chocolate font-mono focus:outline-none focus:border-chocolate"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1.5">Subtitle</label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="e.g. Signature Sculpted Statement Band"
              className="w-full px-3 py-2.5 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none focus:border-chocolate"
            />
          </div>

          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1.5">Category *</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2.5 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none focus:border-chocolate"
            >
              {categories.length === 0 ? (
                <>
                  <option value="rings">Rings</option>
                  <option value="necklaces">Necklaces</option>
                  <option value="earrings">Earrings</option>
                  <option value="bracelets">Bracelets</option>
                </>
              ) : (
                categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))
              )}
            </select>
          </div>
        </div>

        <div>
          <label className="block uppercase font-bold text-espresso/75 mb-1.5">Description *</label>
          <textarea
            rows={4}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2.5 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none focus:border-chocolate"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1.5">Sale Price (₹) *</label>
            <input
              type="number"
              required
              min="1"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full px-3 py-2.5 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none focus:border-chocolate"
            />
          </div>
          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1.5">Original Price (₹)</label>
            <input
              type="number"
              min="1"
              value={originalPrice}
              onChange={(e) => setOriginalPrice(e.target.value)}
              className="w-full px-3 py-2.5 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none focus:border-chocolate"
            />
          </div>
          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1.5">Stock Quantity *</label>
            <input
              type="number"
              required
              min="0"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="w-full px-3 py-2.5 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none focus:border-chocolate"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1.5">Material</label>
            <input
              type="text"
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              className="w-full px-3 py-2.5 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none focus:border-chocolate"
            />
          </div>
          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1.5">Sizes (comma-separated)</label>
            <input
              type="text"
              value={sizesInput}
              onChange={(e) => setSizesInput(e.target.value)}
              placeholder="Size 6, Size 7, Size 8"
              className="w-full px-3 py-2.5 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none focus:border-chocolate"
            />
          </div>
          <div>
            <label className="block uppercase font-bold text-espresso/75 mb-1.5">Colours (comma-separated)</label>
            <input
              type="text"
              value={colorsInput}
              onChange={(e) => setColorsInput(e.target.value)}
              placeholder="18K Gold, Rose Gold, Silver"
              className="w-full px-3 py-2.5 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none focus:border-chocolate"
            />
          </div>
        </div>

        {/* Images Section */}
        <div className="space-y-3 pt-2 border-t border-chocolate/10">
          <label className="block uppercase font-bold text-espresso/75">
            Product Images (Cloudinary Upload or URL) *
          </label>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <label className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-4 py-2.5 bg-chocolate text-ivory uppercase font-bold tracking-wider cursor-pointer hover:bg-chocolate-dark transition-colors">
              {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4 text-champagne" />}
              <span>{isUploading ? 'Uploading...' : 'Upload via Cloudinary'}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                onChange={handleFileUpload}
                className="hidden"
                disabled={isUploading}
              />
            </label>

            <div className="flex-1 flex gap-2">
              <input
                type="url"
                value={manualImageUrl}
                onChange={(e) => setManualImageUrl(e.target.value)}
                placeholder="Or paste HTTPS image URL..."
                className="flex-1 min-w-0 px-3 py-2 bg-ivory border border-chocolate/20 text-chocolate focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddManualUrl}
                className="px-3 py-2 border border-chocolate/25 text-chocolate hover:border-chocolate uppercase font-bold inline-flex items-center gap-1 shrink-0"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </div>

          {images.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5 sm:gap-3 pt-2">
              {images.map((img, idx) => (
                <div key={idx} className="relative aspect-square border border-chocolate/20 bg-ivory group">
                  <img src={img} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setImages((prev) => prev.filter((_, i) => i !== idx))}
                    className="absolute top-1 right-1 p-1 bg-espresso/80 text-ivory rounded-full hover:bg-red-700"
                    aria-label="Remove image"
                  >
                    <X className="w-3 h-3" />
                  </button>
                  {idx === 0 && (
                    <span className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-espresso/80 text-champagne text-[9px] font-bold uppercase">
                      Primary
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Labels */}
        <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-chocolate/10">
          <label className="inline-flex items-center gap-2 cursor-pointer font-semibold text-chocolate">
            <input
              type="checkbox"
              checked={isBestSeller}
              onChange={(e) => setIsBestSeller(e.target.checked)}
              className="accent-chocolate w-4 h-4"
            />
            <span>Best Seller Badge</span>
          </label>

          <label className="inline-flex items-center gap-2 cursor-pointer font-semibold text-chocolate">
            <input
              type="checkbox"
              checked={isNewArrival}
              onChange={(e) => setIsNewArrival(e.target.checked)}
              className="accent-chocolate w-4 h-4"
            />
            <span>New Arrival Badge</span>
          </label>

          {isEdit && (
            <label className="inline-flex items-center gap-2 cursor-pointer font-semibold text-chocolate">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="accent-chocolate w-4 h-4"
              />
              <span>Active on Storefront</span>
            </label>
          )}
        </div>

        <div className="pt-4 border-t border-chocolate/10 flex flex-col-reverse sm:flex-row justify-end gap-3">
          <Link
            to="/admin/products"
            className="w-full sm:w-auto text-center px-5 py-2.5 border border-chocolate/25 text-chocolate uppercase font-bold tracking-wider"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isSaving}
            className="w-full sm:w-auto justify-center px-6 py-2.5 bg-chocolate hover:bg-chocolate-dark text-ivory uppercase font-bold tracking-luxury inline-flex items-center gap-2 disabled:opacity-60"
          >
            {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4 text-champagne" />}
            <span>{isEdit ? 'Save Changes' : 'Create Product'}</span>
          </button>
        </div>
      </form>
    </div>
  )
}
