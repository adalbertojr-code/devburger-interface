import { BrowserRouter } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { CartProvider } from './contexts/CartContext'
import { AppRoutes } from './routes'
import GlobalStyle from './styles/globalStyles'

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppRoutes />
      </CartProvider>
      <ToastContainer autoClose={2000} />
      <GlobalStyle />
    </BrowserRouter>
  )
}
