import { FormEvent, useMemo, useState } from 'react'
import { emailPasswordLogin } from '../../components/AuthGate'
import { useLocation, useNavigate } from 'react-router-dom'
import { useSession, UserRole } from '../../store'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const role: UserRole = useMemo(() => {
    if (location.pathname.startsWith('/admin')) return 'admin'
    if (location.pathname.startsWith('/corporate')) return 'corporate'
    return 'employee'
  }, [location.pathname])
  const setSession = useSession((s) => s.setSession)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const cred = await emailPasswordLogin(email, password)
      setSession({ userId: cred.user.uid, email: cred.user.email ?? email, role })
      if (role === 'admin') navigate('/admin')
      else if (role === 'corporate') navigate('/corporate')
      else navigate('/employee')
    } catch (err: any) {
      setError(err?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container" style={{ padding:'2rem 0', maxWidth:600 }}>
      <h1 style={{ marginBottom: '.5rem' }}>Login ({role})</h1>
      <p className="muted">Use your email and password. Forgot password is available on the email provider if configured.</p>
      <form onSubmit={onSubmit} className="card" style={{ display:'grid', gap:'.75rem', marginTop:'1rem' }}>
        <label>
          <div>Email</div>
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width:'100%', padding:'.625rem', borderRadius:'.5rem', border:'1px solid rgba(2,6,23,.1)' }} />
        </label>
        <label>
          <div>Password</div>
          <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width:'100%', padding:'.625rem', borderRadius:'.5rem', border:'1px solid rgba(2,6,23,.1)' }} />
        </label>
        {error && <div className="card" style={{ background:'#fff5f5', borderColor:'#fecaca' }}>{error}</div>}
        <button className="btn" disabled={loading} type="submit">{loading ? 'Signing in...' : 'Sign In'}</button>
      </form>
    </div>
  )
}

