import { AuthGate } from '../../components/AuthGate'

export default function AdminDashboard() {
  return (
    <AuthGate role="admin">
      <div className="container" style={{ padding:'2rem 0' }}>
        <h1>Admin Dashboard</h1>
        <div className="grid grid-3" style={{ marginTop:'1rem' }}>
          <div className="card"><h3>Product Management</h3><p className="muted">Add/edit/delete products with points cost and stock.</p></div>
          <div className="card"><h3>Order Overview</h3><p className="muted">View orders, filter by status, update shipping, export CSV.</p></div>
          <div className="card"><h3>Corporate Management</h3><p className="muted">Approve corporate signups, monitor points usage.</p></div>
        </div>
      </div>
    </AuthGate>
  )
}

