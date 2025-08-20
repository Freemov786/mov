import { create } from 'zustand'

export type UserRole = 'admin' | 'corporate' | 'employee'

export interface SessionState {
  userId: string | null
  role: UserRole | null
  companyId: string | null
  displayName: string | null
  email: string | null
  points: number
  setSession: (s: Partial<SessionState>) => void
  clearSession: () => void
}

export const useSession = create<SessionState>((set) => ({
  userId: null,
  role: null,
  companyId: null,
  displayName: null,
  email: null,
  points: 0,
  setSession: (s) => set((prev) => ({ ...prev, ...s })),
  clearSession: () => set({ userId: null, role: null, companyId: null, displayName: null, email: null, points: 0 }),
}))

