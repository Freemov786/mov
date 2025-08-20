import { initializeApp } from 'firebase/app'
import { getAuth, sendPasswordResetEmail } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

// Firebase config provided by user
const firebaseConfig = {
  apiKey: 'AIzaSyBNBMPc57ZqQJfSfVrevYYt0986ymCh-VA',
  authDomain: 'tapwell-vending.firebaseapp.com',
  projectId: 'tapwell-vending',
  storageBucket: 'tapwell-vending.firebasestorage.app',
  messagingSenderId: '857008947741',
  appId: '1:857008947741:web:c6d7b905954eb60376bcf4',
  measurementId: 'G-Y4FZ9FLSLZ',
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)

export async function resetPassword(email: string) {
  await sendPasswordResetEmail(auth, email)
}

export default app

