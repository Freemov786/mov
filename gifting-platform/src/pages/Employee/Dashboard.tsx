import { AuthGate } from '../../components/AuthGate'
import { useSession } from '../../store'

export default function EmployeeDashboard() {
  const { points, displayName } = useSession()
  return (
    <AuthGate role="employee">
      <div className="container" style={{ padding:'2rem 0' }}>
        <h1>Welcome{displayName ? `, ${displayName}` : ''}</h1>
        <div className="card" style={{ marginTop:'1rem' }}>
          <strong>Points Balance: </strong>{points}
        </div>
        <div className="grid grid-3" style={{ marginTop:'1rem' }}>
          <div className="card"><h3>Browse Products</h3><p className="muted">View company-selected items, filter and search.</p></div>
          <div className="card"><h3>Your Orders</h3><p className="muted">View order history and shipping status.</p></div>
          <div className="card"><h3>Profile</h3><p className="muted">Manage shipping address and account details.</p></div>
        </div>
      </div>
    </AuthGate>
  )
}

