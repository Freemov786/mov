import { useEffect, useState } from 'react'
import Papa from 'papaparse'
import { useSession } from '../../store'
import { createInvites, listInvites } from '../../services/invites'
import { AuthGate } from '../../components/AuthGate'

export default function CorporateEmployees() {
  const { companyId } = useSession()
  const [rows, setRows] = useState<{ email: string; points: number }[]>([])
  const [invites, setInvites] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  async function refresh() {
    if (!companyId) return
    const list = await listInvites(companyId)
    setInvites(list)
  }

  useEffect(() => { void refresh() }, [companyId])

  async function onUpload(file: File) {
    Papa.parse(file, {
      header: true,
      complete: async (result) => {
        const parsed: any[] = result.data as any[]
        const cleansed = parsed.filter(Boolean).map((r) => ({ email: String(r.email || '').trim(), points: Number(r.points || 0) }))
        setRows(cleansed)
      },
    })
  }

  async function onCreateInvites() {
    if (!companyId) return
    setLoading(true)
    try {
      await createInvites(rows.map((r) => ({ ...r, companyId })))
      setRows([])
      await refresh()
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthGate role="corporate">
      <div className="container" style={{ padding:'2rem 0' }}>
        <h1>Employees & Invitations</h1>
        <div className="card" style={{ display:'grid', gap:'.5rem' }}>
          <input type="file" accept=".csv" onChange={(e) => e.target.files && onUpload(e.target.files[0])} />
          <button className="btn" onClick={onCreateInvites} disabled={!rows.length || loading}>{loading ? 'Saving...' : `Create ${rows.length} Invites`}</button>
          <p className="muted">CSV columns: email, points</p>
        </div>
        <h3 style={{ marginTop:'1rem' }}>Pending Invites</h3>
        <div className="grid grid-3" style={{ marginTop:'.5rem' }}>
          {invites.map((i) => (
            <div className="card" key={i.id}>
              <div><strong>{i.email}</strong></div>
              <div className="muted">{i.points} pts</div>
            </div>
          ))}
        </div>
      </div>
    </AuthGate>
  )
}

