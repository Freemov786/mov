import { AuthGate } from '../../components/AuthGate'

export default function CorporateDashboard() {
  return (
    <AuthGate role="corporate">
      <div className="container" style={{ padding:'2rem 0' }}>
        <h1>Corporate Admin</h1>
        <div className="grid grid-3" style={{ marginTop:'1rem' }}>
          <div className="card"><h3>Sub-page</h3><p className="muted">Create branded sub-page, upload logo, select theme.</p></div>
          <div className="card"><h3>Product Selection</h3><p className="muted">Choose catalog items available to employees.</p></div>
          <div className="card"><h3>Employees & Points</h3><p className="muted">Upload emails, assign points, send invitations.</p></div>
        </div>
      </div>
    </AuthGate>
  )
}

