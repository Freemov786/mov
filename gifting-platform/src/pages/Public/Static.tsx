export function About() {
  return (
    <div className="container" style={{ padding:'2rem 0' }}>
      <h1>About Us</h1>
      <p className="muted">We provide a scalable, points-based corporate gifting platform.</p>
    </div>
  )
}

export function Contact() {
  return (
    <div className="container" style={{ padding:'2rem 0', maxWidth:700 }}>
      <h1>Contact</h1>
      <form className="card" style={{ display:'grid', gap:'.75rem' }}>
        <label>
          <div>Name</div>
          <input type="text" style={{ width:'100%', padding:'.625rem', borderRadius:'.5rem', border:'1px solid rgba(2,6,23,.1)' }} />
        </label>
        <label>
          <div>Email</div>
          <input type="email" style={{ width:'100%', padding:'.625rem', borderRadius:'.5rem', border:'1px solid rgba(2,6,23,.1)' }} />
        </label>
        <label>
          <div>Message</div>
          <textarea rows={5} style={{ width:'100%', padding:'.625rem', borderRadius:'.5rem', border:'1px solid rgba(2,6,23,.1)' }} />
        </label>
        <button className="btn" type="button">Send</button>
      </form>
    </div>
  )
}

export function FAQ() {
  return (
    <div className="container" style={{ padding:'2rem 0' }}>
      <h1>FAQ</h1>
      <div className="card"><h3>How do points work?</h3><p className="muted">Corporate admins assign points to employees. Points are deducted at checkout.</p></div>
      <div className="card" style={{ marginTop:'.75rem' }}><h3>Shipping times</h3><p className="muted">Orders are typically shipped within 3–5 business days.</p></div>
    </div>
  )
}

export function Privacy() {
  return (
    <div className="container" style={{ padding:'2rem 0' }}>
      <h1>Privacy Policy</h1>
      <p className="muted">Placeholder policy text.</p>
    </div>
  )
}

export function Terms() {
  return (
    <div className="container" style={{ padding:'2rem 0' }}>
      <h1>Terms of Service</h1>
      <p className="muted">Placeholder terms text.</p>
    </div>
  )
}

