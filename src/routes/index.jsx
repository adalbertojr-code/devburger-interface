import { Navigate, Route, Routes } from 'react-router-dom'
import { Cart } from '../pages/Cart'
import { Home } from '../pages/Home'
import { Login } from '../pages/Login'
import { Menu } from '../pages/Menu'
import { Register } from '../pages/Register'

function PrivateRoute({ children }) {
  const user = localStorage.getItem('devburger:userData')
  return user ? children : <Navigate to="/login" />
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Register />} />
      <Route path="/" element={<PrivateRoute><Home /></PrivateRoute>} />
      <Route path="/cardapio" element={<PrivateRoute><Menu /></PrivateRoute>} />
      <Route path="/carrinho" element={<PrivateRoute><Cart /></PrivateRoute>} />
    </Routes>
  )
}
