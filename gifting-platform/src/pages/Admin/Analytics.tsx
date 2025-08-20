import { AuthGate } from '../../components/AuthGate'

export default function AdminAnalytics() {
  return (
    <AuthGate role="admin">
      <div className="container" style={{ padding:'2rem 0' }}>
        <h1>Analytics</h1>
        <div className="grid grid-3" style={{ marginTop:'1rem' }}>
          <div className="card"><h3>Total Orders</h3><div className="muted">0</div></div>
          <div className="card"><h3>Popular Products</h3><div className="muted">—</div></div>
          <div className="card"><h3>Low Stock Alerts</h3><div className="muted">—</div></div>
        </div>
      </div>
    </AuthGate>
  )
}

