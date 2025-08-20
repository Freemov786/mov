import { FormEvent, useState } from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth, db } from '../../firebase'
import { setUserRole } from '../../services/roles'
import { addDoc, collection } from 'firebase/firestore'
import { useNavigate } from 'react-router-dom'

export default function CorporateSignup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [slug, setSlug] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password)
      const company = await addDoc(collection(db, 'companies'), {
        name: companyName,
        slug,
        productIds: [],
        isApproved: false,
      })
      await setUserRole(cred.user.uid, { role: 'corporate', companyId: company.id })
      navigate('/corporate')
    } catch (err: any) {
      setError(err?.message || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container" style={{ padding:'2rem 0', maxWidth:600 }}>
      <h1>Sign Up as Corporate</h1>
      <form onSubmit={onSubmit} className="card" style={{ display:'grid', gap:'.75rem', marginTop:'1rem' }}>
        <label>
          <div>Company Name</div>
          <input required value={companyName} onChange={(e) => setCompanyName(e.target.value)} style={{ width:'100%', padding:'.625rem', borderRadius:'.5rem', border:'1px solid rgba(2,6,23,.1)' }} />
        </label>
        <label>
          <div>Subdomain/Slug</div>
          <input required value={slug} onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'))} style={{ width:'100%', padding:'.625rem', borderRadius:'.5rem', border:'1px solid rgba(2,6,23,.1)' }} />
        </label>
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

