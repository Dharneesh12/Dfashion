'use client'
import { useEffect, useState } from 'react'
import { formatPrice, SIZES, COLORS } from '@/lib/utils'
import toast from 'react-hot-toast'
import { Plus, Edit2, Trash2, X } from 'lucide-react'

export default function AdminProducts() {
  const [products, setProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  // Form state
  const [editId, setEditId] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [stock, setStock] = useState('')
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])
  const [selectedColors, setSelectedColors] = useState<string[]>([])
  const [emojiImage, setEmojiImage] = useState('👗')
  const [featured, setFeatured] = useState(false)
  const [trending, setTrending] = useState(false)

  const loadAll = async () => {
    try {
      const [resP, resC] = await Promise.all([
        fetch('/api/products').then(r => r.json()),
        fetch('/api/categories').then(r => r.json())
      ])
      if (Array.isArray(resP)) setProducts(resP)
      if (Array.isArray(resC)) {
        setCategories(resC)
        if (resC.length > 0 && !categoryId) setCategoryId(resC[0].id)
      }
    } catch (err) {
      toast.error('Failed to load products/categories')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadAll()
  }, [])

  const openAdd = () => {
    setEditId(null)
    setName('')
    if (categories.length > 0) setCategoryId(categories[0].id)
    setDescription('')
    setPrice('')
    setStock('')
    setSelectedSizes([])
    setSelectedColors([])
    setEmojiImage('👗')
    setFeatured(false)
    setTrending(false)
    setIsModalOpen(true)
  }

  const openEdit = (product: any) => {
    setEditId(product.id)
    setName(product.name)
    setCategoryId(product.categoryId)
    setDescription(product.description)
    setPrice(product.price.toString())
    setStock(product.stock.toString())
    setSelectedSizes(product.sizes || [])
    setSelectedColors(product.colors || [])
    setEmojiImage(product.images?.[0] || '👗')
    setFeatured(product.featured)
    setTrending(product.trending)
    setIsModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return

    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' })
      if (res.ok) {
        toast.success('Product deleted')
        loadAll()
      } else {
        toast.error('Failed to delete')
      }
    } catch (err) {
      toast.error('An error occurred')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const payload = {
      name,
      categoryId,
      description,
      price: parseFloat(price),
      stock: parseInt(stock),
      sizes: selectedSizes,
      colors: selectedColors,
      images: [emojiImage],
      featured,
      trending
    }

    try {
      const url = editId ? `/api/products/${editId}` : '/api/products'
      const method = editId ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (res.ok) {
        toast.success(editId ? 'Product updated' : 'Product created')
        setIsModalOpen(false)
        loadAll()
      } else {
        const err = await res.json()
        toast.error(err.error || 'Failed to save product')
      }
    } catch (err) {
      toast.error('An error occurred')
    }
  }

  const toggleSize = (size: string) => {
    setSelectedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    )
  }

  const toggleColor = (color: string) => {
    setSelectedColors(prev =>
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    )
  }

  if (loading) return <p>Loading products list...</p>

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button className="btn btn-gold" onClick={openAdd} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Plus size={16} /> Add Product
        </button>
      </div>

      <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
        <table className="admin-table" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Featured</th>
              <th>Trending</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '2rem' }}>No products found</td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p.id}>
                  <td style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderBottom: 'none' }}>
                    <span style={{ fontSize: '1.5rem', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-primary)', borderRadius: '4px' }}>
                      {p.images?.[0] || '👗'}
                    </span>
                    <span style={{ fontWeight: 500 }}>{p.name}</span>
                  </td>
                  <td>{p.category?.name}</td>
                  <td style={{ color: 'var(--gold-500)', fontWeight: 600 }}>{formatPrice(p.price)}</td>
                  <td>{p.stock}</td>
                  <td>{p.featured ? 'Yes' : 'No'}</td>
                  <td>{p.trending ? 'Yes' : 'No'}</td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                      <button className="btn btn-outline btn-sm" onClick={() => openEdit(p)} title="Edit">
                        <Edit2 size={14} />
                      </button>
                      <button className="btn btn-outline btn-sm" onClick={() => handleDelete(p.id)} style={{ color: '#EF4444', borderColor: 'rgba(239, 68, 68, 0.2)' }} title="Delete">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* CRUD Modal */}
      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '12px', width: '100%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto', padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>{editId ? 'Edit Product' : 'Add Product'}</h2>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label>Product Name</label>
                <input type="text" className="form-input" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label>Category</label>
                  <select className="form-input" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label>Visual Emoji (Placeholder Image)</label>
                  <input type="text" className="form-input" value={emojiImage} onChange={(e) => setEmojiImage(e.target.value)} required />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label>Price (INR)</label>
                  <input type="number" className="form-input" value={price} onChange={(e) => setPrice(e.target.value)} required min="0" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label>Stock Qty</label>
                  <input type="number" className="form-input" value={stock} onChange={(e) => setStock(e.target.value)} required min="0" />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label>Description</label>
                <textarea className="form-input" value={description} onChange={(e) => setDescription(e.target.value)} required rows={3} style={{ fontFamily: 'inherit' }} />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Available Sizes</label>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {SIZES.map((sz) => {
                    const isSelected = selectedSizes.includes(sz)
                    return (
                      <button key={sz} type="button" onClick={() => toggleSize(sz)} style={{
                        padding: '0.35rem 0.75rem',
                        border: '1px solid var(--border-color)',
                        borderRadius: '4px',
                        background: isSelected ? 'var(--gold-500)' : 'transparent',
                        color: isSelected ? '#fff' : 'var(--text-primary)',
                        cursor: 'pointer'
                      }}>
                        {sz}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Available Colors</label>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {COLORS.map((clr) => {
                    const isSelected = selectedColors.includes(clr)
                    return (
                      <button key={clr} type="button" onClick={() => toggleColor(clr)} style={{
                        padding: '0.35rem 0.75rem',
                        border: '1px solid var(--border-color)',
                        borderRadius: '4px',
                        background: isSelected ? 'var(--gold-500)' : 'transparent',
                        color: isSelected ? '#fff' : 'var(--text-primary)',
                        cursor: 'pointer'
                      }}>
                        {clr}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.5rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
                  Featured Collection
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={trending} onChange={(e) => setTrending(e.target.checked)} />
                  Trending Collection
                </label>
              </div>

              <button type="submit" className="btn btn-gold" style={{ width: '100%', padding: '1rem', marginTop: '1rem' }}>
                {editId ? 'Update Product' : 'Add Product'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
