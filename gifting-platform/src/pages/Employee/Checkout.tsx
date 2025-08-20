import { useMemo, useState } from 'react'
import { useCart } from '../../store.cart'
import { useSession } from '../../store'
import { placeOrder } from '../../services/firestore'
import { doc, runTransaction } from 'firebase/firestore'
import { db } from '../../firebase'
import { AuthGate } from '../../components/AuthGate'

export default function EmployeeCheckout() {
  const cart = useCart()
  const { userId, companyId, points } = useSession()
  const [address, setAddress] = useState('')
  const [status, setStatus] = useState<string | null>(null)
  const total = cart.totalPoints()

  async function checkout() {
    if (!userId || !companyId) return
    setStatus('Processing...')
    try {
      await runTransaction(db, async (trx) => {
        const empRef = doc(db, 'employees', userId)
        const empSnap = await trx.get(empRef)
        const current = (empSnap.data() as any)?.points || 0
        if (current < total) throw new Error('Insufficient points')
        trx.update(empRef, { points: current - total })
      })
      await placeOrder({
        employeeId: userId,
        companyId,
        items: Object.values(cart.items),
        totalPoints: total,
        status: 'pending',
        shippingAddress: address,
      } as any)
      cart.clear()
      setStatus('Order placed successfully')
    } catch (e: any) {
      setStatus(e?.message || 'Checkout failed')
    }
  }

  return (
    <AuthGate role="employee">
      <div className="container" style={{ padding:'2rem 0', maxWidth:700 }}>
        <h1>Checkout</h1>
        <div className="card" style={{ display:'grid', gap:'.5rem' }}>
          {Object.values(cart.items).map((it) => (
            <div key={it.productId} style={{ display:'flex', justifyContent:'space-between' }}>
              <div>{it.name} × {it.quantity}</div>
              <div>{it.pointCost * it.quantity} pts</div>
            </div>
          ))}
          <div style={{ display:'flex', justifyContent:'space-between', fontWeight:600 }}>
            <div>Total</div>
            <div>{total} pts</div>
          </div>
          <label>
            <div>Shipping Address</div>
            <textarea rows={3} value={address} onChange={(e) => setAddress(e.target.value)} style={{ width:'100%', padding:'.5rem', border:'1px solid rgba(2,6,23,.1)', borderRadius:'.5rem' }} />
          </label>
          <button className="btn" onClick={checkout} disabled={total === 0 || total > points}>Place Order</button>
          {status && <div className="muted">{status}</div>}
        </div>
      </div>
    </AuthGate>
  )
}

