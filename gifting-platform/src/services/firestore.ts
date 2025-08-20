import { addDoc, arrayUnion, collection, deleteDoc, doc, getDoc, getDocs, limit, orderBy, query, serverTimestamp, setDoc, Timestamp, updateDoc, where } from 'firebase/firestore'
import { db } from '../firebase'
import { Company, EmployeeProfile, Order, Product } from '../types'

// Collections
const productsCol = collection(db, 'products')
const companiesCol = collection(db, 'companies')
const employeesCol = collection(db, 'employees')
const ordersCol = collection(db, 'orders')

export async function listProducts(): Promise<Product[]> {
  const snap = await getDocs(query(productsCol, orderBy('name')))
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }))
}

export async function getProduct(id: string): Promise<Product | null> {
  const d = await getDoc(doc(db, 'products', id))
  return d.exists() ? ({ id: d.id, ...(d.data() as any) } as Product) : null
}

export async function upsertProduct(p: Partial<Product> & { id?: string }) {
  if (p.id) {
    await setDoc(doc(db, 'products', p.id), p, { merge: true })
    return p.id
  }
  const res = await addDoc(productsCol, p)
  return res.id
}

export async function deleteProduct(id: string) {
  await deleteDoc(doc(db, 'products', id))
}

export async function upsertCompany(c: Partial<Company> & { id?: string }) {
  if (c.id) {
    await setDoc(doc(db, 'companies', c.id), c, { merge: true })
    return c.id
  }
  const res = await addDoc(companiesCol, c)
  return res.id
}

export async function getCompanyBySlug(slug: string): Promise<Company | null> {
  const snap = await getDocs(query(companiesCol, where('slug', '==', slug), limit(1)))
  if (snap.empty) return null
  const d = snap.docs[0]
  return { id: d.id, ...(d.data() as any) } as Company
}

export async function upsertEmployee(e: Partial<EmployeeProfile> & { id?: string }) {
  if (e.id) {
    await setDoc(doc(db, 'employees', e.id), e, { merge: true })
    return e.id
  }
  const res = await addDoc(employeesCol, e)
  return res.id
}

export async function placeOrder(o: Omit<Order, 'id' | 'createdAt'>) {
  const res = await addDoc(ordersCol, { ...o, createdAt: Date.now() })
  return res.id
}

