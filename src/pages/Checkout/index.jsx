import { CardElement, Elements, useElements, useStripe } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useCart } from '../../contexts/CartContext'
import { api } from '../../services/api'
import { Container, Form, Button } from './styles'

const stripePromise = loadStripe('pk_test_51UpL4L15NJsxD7EPIexcWIX1YdF6BfB1i4QvjCaS6uSsB5jZOG7vWY8rcQcu1LySO4Re88fBtrycwCpRPBqHUHLt00f21auVAA')

function CheckoutForm() {
  const stripe = useStripe()
  const elements = useElements()
  const navigate = useNavigate()
  const { cartProducts, clearCart } = useCart()

  const onSubmit = async (event) => {
    event.preventDefault()
    if (!stripe || !elements) return

    const { data } = await api.post('/create-payment-intent', {
      products: cartProducts.map((product) => ({
        id: product.id,
        price: product.price,
        quantity: product.quantity,
      })),
    })

    const result = await stripe.confirmCardPayment(data.clientSecret, {
      payment_method: { card: elements.getElement(CardElement) },
    })

    if (result.error) {
      toast.error('Pagamento recusado. Confira o cartão.')
      return
    }

    await api.post('/orders', {
      products: cartProducts.map((product) => ({
        id: product.id,
        quantity: product.quantity,
      })),
    })
    toast.success('Pagamento aprovado e pedido realizado!')
    clearCart()
    navigate('/')
  }

  return (
    <Form onSubmit={onSubmit}>
      <h1>Pagamento</h1>
      <p>Cartão de teste: 4242 4242 4242 4242, validade futura, CVC qualquer.</p>
      <CardElement />
      <Button type="submit">Pagar</Button>
    </Form>
  )
}

export function Checkout() {
  return (
    <Container>
      <Elements stripe={stripePromise}>
        <CheckoutForm />
      </Elements>
    </Container>
  )
}
