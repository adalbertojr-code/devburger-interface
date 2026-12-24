import { Navigate, Route, Routes } from 'react-router-dom'
import { Orders } from '../pages/Admin/Orders'
import { Products } from '../pages/Admin/Products'
import { NewProduct } from '../pages/Admin/NewProduct'
import { Cart } from '../pages/Cart'
import { Checkout } from '../pages/Checkout'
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
      <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
      <Route path="/admin/pedidos" element={<PrivateRoute><Orders /></PrivateRoute>} />
      <Route path="/admin/produtos" element={<PrivateRoute><Products /></PrivateRoute>} />
      <Route path="/admin/novo-produto" element={<PrivateRoute><NewProduct /></PrivateRoute>} />
    </Routes>
  )
}
