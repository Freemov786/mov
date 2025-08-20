import { AuthGate } from '../../components/AuthGate'

export default function AdminOrders() {
  return (
    <AuthGate role="admin">
      <div className="container" style={{ padding:'2rem 0' }}>
        <h1>Orders</h1>
        <div className="card" style={{ marginTop:'1rem' }}>
          <p className="muted">Filter by status, update shipping, export CSV. (To be implemented)</p>
        </div>
      </div>
    </AuthGate>
  )
}

