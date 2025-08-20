import { FormEvent, useState } from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../../firebase'
import { useNavigate } from 'react-router-dom'
import { consumeInviteAndCreateProfile } from '../../services/invites'

export default function EmployeeSignup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password)
      await consumeInviteAndCreateProfile(email, cred.user.uid)
      navigate('/employee')
    } catch (err: any) {
      setError(err?.message || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container" style={{ padding:'2rem 0', maxWidth:600 }}>
      <h1>Employee Signup</h1>
      <p className="muted">Use the same email that received the invitation.</p>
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
        <button className="btn" disabled={loading} type="submit">{loading ? 'Creating...' : 'Create Account'}</button>
      </form>
    </div>
  )
}

