import React, { useState, useEffect, useCallback } from 'react'
import { Plus, Edit2, Power, RotateCcw, Upload, Loader2, X, AlertCircle } from 'lucide-react'
import { adminService, AdminCategory } from '../../services/adminService'
import { useNotification } from '../../context/NotificationContext'

export const AdminCategoriesPage: React.FC = () => {
  const { showToast } = useNotification()
  const [categories, setCategories] = useState<AdminCategory[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editing, setEditing] = useState<AdminCategory | null>(null)
  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')
  const [tagline, setTagline] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const fetchCategories = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const res = await adminService.getCategories()
      setCategories(res)
    } catch (err: any) {
      setError(err.message || 'Unable to load categories.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchCategories()
  }, [fetchCategories])

  const openCreate = () => {
    setEditing(null)
    setName('')
    setSlug('')
    setTagline('')
    setDescription('')
    setImage('')
    setFormError(null)
    setIsModalOpen(true)
  }

  const openEdit = (cat: AdminCategory) => {
    setEditing(cat)
    setName(cat.name)
    setSlug(cat.slug)
    setTagline(cat.tagline || '')
    setDescription(cat.description || '')
    setImage(cat.image)
    setFormError(null)
    setIsModalOpen(true)
  }

  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setIsUploading(true)
    setFormError(null)
    try {
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(String(reader.result))
        reader.onerror = reject
        reader.readAsDataURL(file)
      })
      const res = await adminService.uploadImage(base64, file.type, file.size)
      setImage(res.secureUrl || res.url)
    } catch (err: any) {
      setFormError(err.message || 'Image upload failed.')
    } finally {
      setIsUploading(false)
      e.target.value = ''
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError(null)
    if (name.trim().length < 2) return setFormError('Name must be at least 2 characters.')
    if (!/^[a-z0-9-]+$/.test(slug.trim())) return setFormError('Slug must be lowercase letters, numbers, or hyphens.')
    if (!image.trim()) return setFormError('Cover image URL is required.')

    setIsSaving(true)
    try {
      const payload = {
        name: name.trim(),
        slug: slug.trim(),
        tagline: tagline.trim() || undefined,
        description: description.trim() || undefined,
        image: image.trim(),
      }
      if (editing) {
        await adminService.updateCategory(editing.id || editing._id!, payload)
        showToast({ title: 'Category Updated', message: `${payload.name} updated.` })
      } else {
        await adminService.createCategory(payload)
        showToast({ title: 'Category Created', message: `${payload.name} added.` })
      }
      setIsModalOpen(false)
      fetchCategories()
    } catch (err: any) {
      setFormError(err.message || 'Failed to save category.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleToggle = async (cat: AdminCategory) => {
    const id = cat.id || cat._id!
    try {
      if (cat.isActive) {
        await adminService.deactivateCategory(id)
        showToast({ title: 'Category Deactivated', message: `${cat.name} deactivated.` })
      } else {
        await adminService.updateCategory(id, { isActive: true })
        showToast({ title: 'Category Reactivated', message: `${cat.name} is active.` })
      }
      fetchCategories()
    } catch (err: any) {
      showToast({ title: 'Cannot Deactivate', message: err.message, type: 'error' })
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-luxury text-champagne-dark block mb-1">
            Taxonomy
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl text-chocolate font-normal">
            Category Management
          </h1>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-chocolate hover:bg-chocolate-dark text-ivory text-xs uppercase font-bold tracking-luxury shadow-subtle self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-champagne" />
          <span>Add Category</span>
        </button>
      </div>

      {isLoading ? (
        <div className="py-16 flex justify-center">
          <Loader2 className="w-7 h-7 animate-spin text-chocolate" />
        </div>
      ) : error ? (
        <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {categories.map((cat) => (
            <div
              key={cat.id || cat.slug}
              className="bg-ivory-light border border-chocolate/15 shadow-subtle overflow-hidden flex flex-col"
            >
              <div className="relative h-40 bg-ivory">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                <span
                  className={`absolute top-3 right-3 px-2 py-0.5 text-[10px] font-bold uppercase border ${
                    cat.isActive
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-stone-100 text-stone-700 border-stone-300'
                  }`}
                >
                  {cat.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between text-xs space-y-4">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-serif text-xl text-chocolate">{cat.name}</h2>
                    <span className="font-mono text-[11px] text-espresso/55">/{cat.slug}</span>
                  </div>
                  {cat.tagline && <p className="text-champagne-dark font-semibold mt-0.5">{cat.tagline}</p>}
                  {cat.description && <p className="text-espresso/70 mt-2 line-clamp-2">{cat.description}</p>}
                </div>

                <div className="pt-3 border-t border-chocolate/10 flex items-center justify-between">
                  <span className="font-semibold text-chocolate">
                    {cat.activeProductCount} active / {cat.productCount} total products
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(cat)}
                      className="p-1.5 border border-chocolate/20 text-chocolate hover:border-chocolate bg-ivory"
                      title="Edit category"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggle(cat)}
                      className={`p-1.5 border bg-ivory ${
                        cat.isActive
                          ? 'border-red-200 text-red-700 hover:border-red-400'
                          : 'border-emerald-200 text-emerald-800 hover:border-emerald-400'
                      }`}
                      title={cat.isActive ? 'Deactivate category' : 'Reactivate category'}
                    >
                      {cat.isActive ? <Power className="w-3.5 h-3.5" /> : <RotateCcw className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/60 backdrop-blur-sm">
          <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-ivory border border-champagne/40 p-4 sm:p-6 shadow-luxury-lg space-y-4 text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-chocolate/15">
              <h2 className="font-serif text-xl text-chocolate">
                {editing ? `Edit Category: ${editing.name}` : 'Create New Category'}
              </h2>
              <button type="button" onClick={() => setIsModalOpen(false)} className="text-chocolate">
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-800">{formError}</div>
            )}

            <form onSubmit={handleSave} className="space-y-3.5">
              <div>
                <label className="block uppercase font-bold text-espresso/75 mb-1">Category Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (!editing) {
                      setSlug(
                        e.target.value
                          .toLowerCase()
                          .trim()
                          .replace(/[^a-z0-9\s-]/g, '')
                          .replace(/\s+/g, '-')
                      )
                    }
                  }}
                  className="w-full px-3 py-2 bg-ivory-light border border-chocolate/20 text-chocolate focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase font-bold text-espresso/75 mb-1">Slug *</label>
                <input
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase())}
                  className="w-full px-3 py-2 bg-ivory-light border border-chocolate/20 text-chocolate font-mono focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase font-bold text-espresso/75 mb-1">Tagline</label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  className="w-full px-3 py-2 bg-ivory-light border border-chocolate/20 text-chocolate focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase font-bold text-espresso/75 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 bg-ivory-light border border-chocolate/20 text-chocolate focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase font-bold text-espresso/75 mb-1">Cover Image *</label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="url"
                    required
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="https://..."
                    className="flex-1 min-w-0 px-3 py-2 bg-ivory-light border border-chocolate/20 text-chocolate focus:outline-none"
                  />
                  <label className="px-3 py-2 bg-chocolate text-ivory font-bold uppercase cursor-pointer inline-flex items-center justify-center gap-1.5 shrink-0">
                    {isUploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                    <span>Upload</span>
                    <input type="file" accept="image/*" onChange={handleUploadImage} className="hidden" />
                  </label>
                </div>
                {image && (
                  <img src={image} alt="Preview" className="mt-2 h-24 w-full object-cover border border-chocolate/15" />
                )}
              </div>

              <div className="pt-3 border-t border-chocolate/10 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-chocolate/25 text-chocolate uppercase font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-5 py-2 bg-chocolate text-ivory uppercase font-bold tracking-wider"
                >
                  {isSaving ? 'Saving...' : editing ? 'Update Category' : 'Create Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
