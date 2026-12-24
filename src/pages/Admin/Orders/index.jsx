import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { api } from '../../../services/api'
import { Container, OrderCard, StatusSelect } from './styles'

const statusOptions = [
  'Pedido realizado',
  'Em preparo',
  'Pedido pronto',
  'Pedido a caminho',
  'Entregue',
]

export function Orders() {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    async function loadOrders() {
      const { data } = await api.get('/orders')
      setOrders(data)
    }
    loadOrders()
  }, [])

  const formatPrice = (price) =>
    (price / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

  const changeStatus = async (orderId, status) => {
    try {
      await api.put(`/orders/${orderId}`, { status })
      setOrders(orders.map((order) =>
        order._id === orderId ? { ...order, status } : order))
      toast.success('Status atualizado')
    } catch {
      toast.error('Erro ao atualizar o status')
    }
  }

  return (
    <Container>
      <Link to="/">Voltar</Link>
      <h1>Pedidos</h1>
      {orders.map((order) => (
        <OrderCard key={order._id}>
          <div>
            <strong>Cliente:</strong> {order.user.name}
            <ul>
              {order.products.map((product) => (
                <li key={product.id}>
                  {product.quantity}x {product.name} — {formatPrice(product.price * product.quantity)}
                </li>
              ))}
            </ul>
            <strong>
              Total: {formatPrice(order.products.reduce(
                (acc, product) => acc + product.price * product.quantity, 0))}
            </strong>
          </div>
          <StatusSelect
            value={order.status}
            onChange={(event) => changeStatus(order._id, event.target.value)}
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </StatusSelect>
        </OrderCard>
      ))}
    </Container>
  )
}
