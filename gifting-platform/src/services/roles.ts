import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from '../firebase'
import { UserRole } from '../store'

export interface RoleDoc {
  role: UserRole
  companyId?: string
}

export async function getUserRole(uid: string): Promise<RoleDoc | null> {
  const d = await getDoc(doc(db, 'roles', uid))
  return d.exists() ? (d.data() as RoleDoc) : null
}

export async function setUserRole(uid: string, data: RoleDoc) {
  await setDoc(doc(db, 'roles', uid), data, { merge: true })
}

