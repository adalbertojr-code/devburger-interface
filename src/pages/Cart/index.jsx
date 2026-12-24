import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useCart } from '../../contexts/CartContext'
import { api } from '../../services/api'
import { Container, Item, Quantity, Button, Total } from './styles'

export function Cart() {
  const { cartProducts, increaseProduct, decreaseProduct, clearCart } = useCart()
  const navigate = useNavigate()

  const formatPrice = (price) =>
    (price / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

  const total = cartProducts.reduce(
    (acc, product) => acc + product.price * product.quantity, 0)

  const submitOrder = async () => {
    try {
      await api.post('/orders', {
        products: cartProducts.map((product) => ({
          id: product.id,
          quantity: product.quantity,
        })),
      })
      toast.success('Pedido realizado com sucesso!')
      clearCart()
      navigate('/')
    } catch {
      toast.error('Erro ao finalizar o pedido')
    }
  }

  return (
    <Container>
      <Link to="/cardapio">Voltar ao cardápio</Link>
      <h1>Carrinho</h1>
      {cartProducts.length === 0 && <p>Seu carrinho está vazio.</p>}
      {cartProducts.map((product) => (
        <Item key={product.id}>
          <img src={product.url} alt={product.name} />
          <div>
            <p>{product.name}</p>
            <strong>{formatPrice(product.price * product.quantity)}</strong>
          </div>
          <Quantity>
            <button onClick={() => decreaseProduct(product.id)}>-</button>
            <span>{product.quantity}</span>
            <button onClick={() => increaseProduct(product.id)}>+</button>
          </Quantity>
        </Item>
      ))}
      {cartProducts.length > 0 && (
        <>
          <Total>Total: {formatPrice(total)}</Total>
          <Button onClick={submitOrder}>Finalizar pedido</Button>
        </>
      )}
    </Container>
  )
}
