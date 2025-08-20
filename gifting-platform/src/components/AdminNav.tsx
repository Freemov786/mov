import { Link, useLocation } from 'react-router-dom'

export default function AdminNav() {
  const { pathname } = useLocation()
  function tab(to: string, label: string) {
    const active = pathname === to
    return <Link key={to} className={`btn ${active ? '' : 'secondary'}`} to={to}>{label}</Link>
  }
  return (
    <div className="container" style={{ display:'flex', gap:'.5rem', padding:'1rem 0' }}>
      {tab('/admin', 'Dashboard')}
      {tab('/admin/products', 'Products')}
      {tab('/admin/orders', 'Orders')}
      {tab('/admin/analytics', 'Analytics')}
    </div>
  )
}

