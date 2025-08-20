import { useEffect, useMemo, useState } from 'react'
import { useSession } from '../../store'
import { collection, getDoc, getDocs, query, where, doc } from 'firebase/firestore'
import { db } from '../../firebase'
import { Product } from '../../types'
import { useCart } from '../../store.cart'

export default function EmployeeCatalog() {
  const { companyId, points } = useSession()
  const [products, setProducts] = useState<Product[]>([])
  const cart = useCart()

  useEffect(() => {
    async function load() {
      if (!companyId) return
      const comp = await getDoc(doc(db, 'companies', companyId))
      const productIds: string[] = (comp.exists() ? (comp.data() as any).productIds : []) || []
      if (!productIds.length) { setProducts([]); return }
      const snap = await getDocs(query(collection(db, 'products'), where('__name__', 'in', productIds.slice(0, 10))))
      const list = snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })) as Product[]
      setProducts(list)
    }
    void load()
  }, [companyId])

  const total = cart.totalPoints()
  const remaining = points - total

  return (
    <div className="container" style={{ padding:'2rem 0' }}>
      <h1>Catalog</h1>
      <div className="muted">Remaining points: {remaining}</div>
      <div className="grid grid-3" style={{ marginTop:'1rem' }}>
        {products.map((p) => (
          <div key={p.id} className="card">
            <div className="chip">{p.pointCost} pts</div>
            <h3 style={{ marginTop:'.25rem' }}>{p.name}</h3>
            <p className="muted">{p.description}</p>
            <button className="btn" onClick={() => cart.add({ productId: p.id, quantity: 1, pointCost: p.pointCost, name: p.name })} disabled={remaining < p.pointCost}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  )
}

