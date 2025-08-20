export interface Product {
  id: string
  name: string
  description: string
  images: string[]
  pointCost: number
  stock: number
  categories?: string[]
  isActive?: boolean
}

export type OrderStatus = 'pending' | 'approved' | 'shipped' | 'delivered' | 'cancelled'

export interface OrderItem {
  productId: string
  quantity: number
  pointCost: number
}

export interface Order {
  id: string
  employeeId: string
  companyId: string
  items: OrderItem[]
  totalPoints: number
  status: OrderStatus
  createdAt: number
  shippingAddress?: string
}

export interface Company {
  id: string
  name: string
  slug: string
  logoUrl?: string
  theme?: 'blue' | 'white' | 'dark'
  productIds: string[]
  isApproved?: boolean
}

export interface EmployeeProfile {
  id: string
  email: string
  displayName?: string
  companyId: string
  points: number
  address?: string
}

