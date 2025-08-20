import { Routes, Route } from 'react-router-dom'
import CorporateDashboard from './Dashboard'
import CorporateProducts from './Products'
import CorporateEmployees from './Employees'
import { AuthGate } from '../../components/AuthGate'

export default function CorporateRouter() {
  return (
    <AuthGate role="corporate">
      <Routes>
        <Route path="/corporate" element={<CorporateDashboard />} />
        <Route path="/corporate/products" element={<CorporateProducts />} />
        <Route path="/corporate/employees" element={<CorporateEmployees />} />
      </Routes>
    </AuthGate>
  )
}

