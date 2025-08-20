import { useParams } from 'react-router-dom'

export default function CompanyPage() {
  const { slug } = useParams()
  return (
    <div className="container" style={{ padding:'2rem 0' }}>
      <div className="chip">Company</div>
      <h1 style={{ marginTop: '.5rem' }}>{slug}</h1>
      <p className="muted">Branded sub-page for {slug}. Restrict products and access to this company’s employees.</p>
      <div className="grid grid-3" style={{ marginTop:'1rem' }}>
        <div className="card"><h3>Catalog</h3><p className="muted">Company-selected items.</p></div>
        <div className="card"><h3>Announcements</h3><p className="muted">Corporate messages and campaigns.</p></div>
        <div className="card"><h3>Support</h3><p className="muted">Contact your corporate admin for help.</p></div>
      </div>
    </div>
  )
}

