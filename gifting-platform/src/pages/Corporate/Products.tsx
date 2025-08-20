import { useEffect, useState } from 'react'
import { AuthGate } from '../../components/AuthGate'
import { listProducts, upsertCompany } from '../../services/firestore'
import { Product } from '../../types'
import { useSession } from '../../store'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../../firebase'

export default function CorporateProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [selected, setSelected] = useState<Record<string, boolean>>({})
  const { companyId } = useSession()

  useEffect(() => {
    async function init() {
      const [list, companySnap] = await Promise.all([
        listProducts(),
        companyId ? getDoc(doc(db, 'companies', companyId)) : Promise.resolve(null as any),
      ])
      setProducts(list)
      const chosen: string[] = companySnap?.exists() ? (companySnap.data() as any).productIds || [] : []
      const sel: Record<string, boolean> = {}
      for (const id of chosen) sel[id] = true
      setSelected(sel)
    }
    void init()
  }, [companyId])

  async function save() {
    if (!companyId) return
    const productIds = Object.entries(selected).filter(([, v]) => v).map(([k]) => k)
    await upsertCompany({ id: companyId, productIds })
  }

  return (
    <AuthGate role="corporate">
      <div className="container" style={{ padding:'2rem 0' }}>
        <h1>Product Selection</h1>
        <div className="grid grid-3" style={{ marginTop:'1rem' }}>
          {products.map((p) => (
            <label key={p.id} className="card" style={{ display:'grid', gap:'.25rem' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <strong>{p.name}</strong>
                <input type="checkbox" checked={!!selected[p.id]} onChange={(e) => setSelected((s) => ({ ...s, [p.id]: e.target.checked }))} />
              </div>
              <div className="muted">{p.pointCost} pts • Stock {p.stock}</div>
              <div className="muted">{p.description}</div>
            </label>
          ))}
        </div>
        <button className="btn" style={{ marginTop:'1rem' }} onClick={save}>Save Selection</button>
      </div>
    </AuthGate>
  )
}

