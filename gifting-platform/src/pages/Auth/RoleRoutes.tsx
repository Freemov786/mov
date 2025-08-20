import { Routes, Route } from 'react-router-dom'
import Login from './Login'

export default function RoleRoutes() {
  return (
    <Routes>
      <Route path="/admin/login" element={<Login />} />
      <Route path="/corporate/login" element={<Login />} />
      <Route path="/employee/login" element={<Login />} />
    </Routes>
  )
}

