import { ReactNode, useEffect } from 'react'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { auth } from '../firebase'
import { useSession, UserRole } from '../store'
import { useNavigate } from 'react-router-dom'

export function AuthGate({ children, role }: { children: ReactNode; role: UserRole }) {
  const navigate = useNavigate()
  const { userId, role: currentRole, clearSession } = useSession()

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user) {
        if (role === 'admin') navigate('/admin/login')
        if (role === 'corporate') navigate('/corporate/login')
        if (role === 'employee') navigate('/employee/login')
      }
    })
    return () => unsub()
  }, [navigate, role])

  if (!userId || currentRole !== role) {
    return null
  }
  return <>{children}</>
}

export async function emailPasswordLogin(email: string, password: string) {
  return signInWithEmailAndPassword(auth, email, password)
}

export async function logout() {
  await signOut(auth)
  useSession.getState().clearSession()
}

