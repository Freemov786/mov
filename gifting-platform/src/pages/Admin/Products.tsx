import { FormEvent, useEffect, useState } from 'react'
import { AuthGate } from '../../components/AuthGate'
import { deleteProduct, listProducts, upsertProduct } from '../../services/firestore'
import { Product } from '../../types'

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [name, setName] = useState('')
  const [pointCost, setPointCost] = useState<number>(0)
  const [stock, setStock] = useState<number>(0)
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)

  async function refresh() {
    const list = await listProducts()
    setProducts(list)
  }

  useEffect(() => {
    void refresh()
  }, [])

  async function onAdd(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      await upsertProduct({ name, pointCost, stock, description, images: [], isActive: true })
      setName(''); setPointCost(0); setStock(0); setDescription('')
      await refresh()
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthGate role="admin">
      <div className="container" style={{ padding:'2rem 0' }}>
        <h1>Products</h1>
        <form onSubmit={onAdd} className="card" style={{ display:'grid', gap:'.5rem', marginTop:'1rem' }}>
          <div style={{ display:'grid', gap:'.5rem', gridTemplateColumns:'1fr 1fr 1fr' }}>
            <label><div>Name</div><input value={name} onChange={(e)=>setName(e.target.value)} style={{ padding:'.5rem', border:'1px solid rgba(2,6,23,.1)', borderRadius:'.5rem' }} /></label>
            <label><div>Point Cost</div><input type="number" value={pointCost} onChange={(e)=>setPointCost(Number(e.target.value))} style={{ padding:'.5rem', border:'1px solid rgba(2,6,23,.1)', borderRadius:'.5rem' }} /></label>
            <label><div>Stock</div><input type="number" value={stock} onChange={(e)=>setStock(Number(e.target.value))} style={{ padding:'.5rem', border:'1px solid rgba(2,6,23,.1)', borderRadius:'.5rem' }} /></label>
          </div>
          <label><div>Description</div><textarea value={description} onChange={(e)=>setDescription(e.target.value)} rows={3} style={{ padding:'.5rem', border:'1px solid rgba(2,6,23,.1)', borderRadius:'.5rem' }} /></label>
          <button className="btn" disabled={loading} type="submit">{loading ? 'Saving...' : 'Add Product'}</button>
        </form>
        <div className="grid grid-3" style={{ marginTop:'1rem' }}>
          {products.map((p) => (
            <div key={p.id} className="card">
              <div className="chip">{p.pointCost} pts</div>
              <h3 style={{ marginTop: '.25rem' }}>{p.name}</h3>
              <div className="muted">Stock: {p.stock}</div>
              <p className="muted">{p.description}</p>
              <div style={{ display:'flex', gap:'.5rem' }}>
                <button className="btn secondary" type="button">Edit</button>
                <button className="btn" type="button" onClick={async()=>{ await deleteProduct(p.id); await refresh() }}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AuthGate>
  )
}

