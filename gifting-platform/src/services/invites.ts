import { addDoc, collection, deleteDoc, doc, getDocs, limit, query, where, writeBatch } from 'firebase/firestore'
import { db } from '../firebase'
import { setUserRole } from './roles'

const invitesCol = collection(db, 'invites')

export interface InviteRow { email: string; points: number; companyId: string }

export async function createInvites(rows: InviteRow[]) {
  const batch = writeBatch(db)
  for (const row of rows) {
    const ref = doc(invitesCol)
    batch.set(ref, { email: row.email.toLowerCase(), points: row.points, companyId: row.companyId, createdAt: Date.now() })
  }
  await batch.commit()
}

export async function listInvites(companyId: string) {
  const snap = await getDocs(query(invitesCol, where('companyId', '==', companyId)))
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }))
}

export async function consumeInviteAndCreateProfile(email: string, uid: string) {
  const snap = await getDocs(query(invitesCol, where('email', '==', email.toLowerCase()), limit(1)))
  if (snap.empty) throw new Error('No invite found for this email')
  const invite = { id: snap.docs[0].id, ...(snap.docs[0].data() as any) }
  // Create employee profile doc with uid as id
  const batch = writeBatch(db)
  const employeeRef = doc(db, 'employees', uid)
  batch.set(employeeRef, { id: uid, email: email.toLowerCase(), companyId: invite.companyId, points: invite.points })
  batch.delete(doc(invitesCol, invite.id))
  await batch.commit()
  await setUserRole(uid, { role: 'employee', companyId: invite.companyId })
}

