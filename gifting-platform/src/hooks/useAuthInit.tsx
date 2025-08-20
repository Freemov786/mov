import { useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase'
import { useSession } from '../store'
import { getUserRole } from '../services/roles'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase'

export function useAuthInit() {
  const setSession = useSession((s) => s.setSession)
  const clearSession = useSession((s) => s.clearSession)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        clearSession()
        return
      }
      const roleDoc = await getUserRole(user.uid)
      let points = 0
      let displayName: string | null = user.displayName ?? null
      let companyId: string | null = (roleDoc?.companyId as string) ?? null
      if (roleDoc?.role === 'employee') {
        const empSnap = await getDoc(doc(db, 'employees', user.uid))
        if (empSnap.exists()) {
          const data: any = empSnap.data()
          points = Number(data.points || 0)
          displayName = data.displayName || displayName
          companyId = data.companyId || companyId
        }
      }
      setSession({
        userId: user.uid,
        email: user.email ?? null,
        displayName,
        role: roleDoc?.role ?? null,
        companyId,
        points,
      })
    })
    return () => unsub()
  }, [setSession, clearSession])
}

