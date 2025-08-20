export default function PublicHome() {
  return (
    <main>
      <section className="hero">
        <div className="container" style={{ display:'grid', gap:'1rem' }}>
          <h1 style={{ fontSize:'2.25rem', margin:0 }}>Streamline corporate gifting with points-based redemption.</h1>
          <p className="muted" style={{ margin:0 }}>No payments needed. Corporate admins assign points; employees redeem gifts; gifting company manages fulfillment.</p>
          <div style={{ display:'flex', gap:'.75rem', marginTop:'.5rem', flexWrap:'wrap' }}>
            <a className="btn" href="/corporate/signup">Sign Up as Corporate</a>
            <a className="btn secondary" href="/contact">Contact Gifting Company</a>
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

