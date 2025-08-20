import { Routes, Route } from 'react-router-dom'
import AdminDashboard from './Dashboard'
import AdminProducts from './Products'
import AdminOrders from './Orders'
import AdminAnalytics from './Analytics'
import AdminNav from '../../components/AdminNav'
import { AuthGate } from '../../components/AuthGate'

export default function AdminRouter() {
  return (
    <AuthGate role="admin">
      <AdminNav />
      <Routes>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/admin/orders" element={<AdminOrders />} />
        <Route path="/admin/analytics" element={<AdminAnalytics />} />
      </Routes>
    </AuthGate>
  )
}

