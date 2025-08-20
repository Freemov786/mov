import { Routes, Route } from 'react-router-dom'
import EmployeeDashboard from './Dashboard'
import EmployeeCatalog from './Catalog'
import EmployeeCheckout from './Checkout'
import EmployeeOrders from './Orders'
import { AuthGate } from '../../components/AuthGate'

export default function EmployeeRouter() {
  return (
    <AuthGate role="employee">
      <Routes>
        <Route path="/employee" element={<EmployeeDashboard />} />
        <Route path="/employee/catalog" element={<EmployeeCatalog />} />
        <Route path="/employee/checkout" element={<EmployeeCheckout />} />
        <Route path="/employee/orders" element={<EmployeeOrders />} />
      </Routes>
    </AuthGate>
  )
}

