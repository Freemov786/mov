import { useEffect, useState } from 'react'
import { useSession } from '../../store'
import { collection, getDocs, orderBy, query, where } from 'firebase/firestore'
import { db } from '../../firebase'

export default function EmployeeOrders() {
  const { userId } = useSession()
  const [orders, setOrders] = useState<any[]>([])

  useEffect(() => {
    async function load() {
      if (!userId) return
      const snap = await getDocs(query(collection(db, 'orders'), where('employeeId', '==', userId), orderBy('createdAt', 'desc')))
      setOrders(snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })))
    }
    void load()
  }, [userId])

  return (
    <div className="container" style={{ padding:'2rem 0' }}>
      <h1>Your Orders</h1>
      <div className="grid grid-3" style={{ marginTop:'1rem' }}>
        {orders.map((o) => (
          <div className="card" key={o.id}>
            <div><strong>{o.totalPoints} pts</strong> • {o.status}</div>
            <div className="muted">{new Date(o.createdAt).toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

