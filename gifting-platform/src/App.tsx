import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import './index.css'
import PublicHome from './pages/Public/Home'
import AdminDashboard from './pages/Admin/Dashboard'
import CorporateRouter from './pages/Corporate/Router'
import EmployeeRouter from './pages/Employee/Router'
import Login from './pages/Auth/Login'
import { About, Contact, FAQ, Privacy, Terms } from './pages/Public/Static'
import CompanyPage from './pages/Company/CompanyPage'
import CorporateSignup from './pages/Corporate/Signup'
import { useAuthInit } from './hooks/useAuthInit'
import AdminRouter from './pages/Admin/Router'

function Nav() {
  return (
    <header className="card" style={{ position: 'sticky', top: 0, zIndex: 10 }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem' }}>
            <div className="chip">Gifting</div>
            <strong>Corporate Gifting Platform</strong>
          </div>
        </Link>
        <nav style={{ display: 'flex', gap: '.5rem' }}>
          <Link className="btn secondary" to="/corporate">Corporate Login</Link>
          <Link className="btn secondary" to="/employee">Employee Login</Link>
          <Link className="btn" to="/admin">Admin</Link>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(2,6,23,.08)', marginTop: '2rem' }}>
      <div className="container" style={{ display:'flex', flexWrap:'wrap', gap:'1rem', justifyContent:'space-between', padding:'2rem 0' }}>
        <div className="muted">© {new Date().getFullYear()} Corporate Gifting Platform</div>
        <div style={{ display:'flex', gap:'.75rem' }}>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  )
}

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="container" style={{ display:'grid', gap:'1rem' }}>
          <h1 style={{ fontSize:'2.25rem', margin:0 }}>Streamline corporate gifting with points-based redemption.</h1>
          <p className="muted" style={{ margin:0 }}>No payments needed. Corporate admins assign points; employees redeem gifts; gifting company manages fulfillment.</p>
          <div style={{ display:'flex', gap:'.75rem', marginTop:'.5rem', flexWrap:'wrap' }}>
            <Link className="btn" to="/corporate/signup">Sign Up as Corporate</Link>
            <Link className="btn secondary" to="/contact">Contact Gifting Company</Link>
          </div>
        </div>
      </section>
      <section>
        <div className="container" style={{ padding:'2rem 0' }}>
          <h2>How It Works</h2>
          <div className="grid grid-3" style={{ marginTop:'1rem' }}>
            <div className="card">
              <h3>For Corporates</h3>
              <p className="muted">Create a branded sub-page, select products, assign points, and invite employees by email.</p>
            </div>
            <div className="card">
              <h3>For Employees</h3>
              <p className="muted">Log in, browse your company’s curated catalog, and checkout with points — no payments.</p>
            </div>
            <div className="card">
              <h3>For Gifting Company</h3>
              <p className="muted">Manage products, view and fulfill orders, monitor stock, and export reports.</p>
            </div>
          </div>
          <div className="card" style={{ marginTop:'1rem' }}>
            <h3>Testimonials</h3>
            <p className="muted">“This platform made our holiday gifting effortless.” — Placeholder</p>
          </div>
        </div>
      </section>
    </main>
  )
}

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="container" style={{ padding:'2rem 0' }}>
      <h1>{title}</h1>
      <p className="muted">Coming soon.</p>
    </div>
  )
}

function App() {
  useAuthInit()
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<PublicHome />} />
        <Route path="/admin/*" element={<AdminRouter />} />
        <Route path="/corporate/*" element={<CorporateRouter />} />
        <Route path="/employee/*" element={<EmployeeRouter />} />
        <Route path="/admin/login" element={<Login />} />
        <Route path="/corporate/login" element={<Login />} />
        <Route path="/employee/login" element={<Login />} />
        <Route path="/corporate/signup" element={<CorporateSignup />} />
        <Route path="/company/:slug" element={<CompanyPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
