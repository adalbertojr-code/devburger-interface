import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useCart } from '../../contexts/CartContext'
import { api } from '../../services/api'
import { Container, Header, Title, Row, Card, Price, Button } from './styles'

export function Home() {
  const [categories, setCategories] = useState([])
  const [offers, setOffers] = useState([])
  const { putProductInCart } = useCart()
  const user = JSON.parse(localStorage.getItem('devburger:userData'))

  useEffect(() => {
    async function loadData() {
      const { data: categoriesData } = await api.get('/categories')
      const { data: productsData } = await api.get('/products')
      setCategories(categoriesData)
      setOffers(productsData.filter((product) => product.offer))
    }
    loadData()
  }, [])

  const formatPrice = (price) =>
    (price / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

  return (
    <Container>
      <Header>
        <Title>DevBurger</Title>
        <nav>
          <Link to="/cardapio">Cardápio</Link>
          <Link to="/carrinho">Carrinho</Link>
          <span>Olá, {user?.name}</span>
        </nav>
      </Header>

      <h2>Categorias</h2>
      <Row>
        {categories.map((category) => (
          <Card key={category.id}>
            <img src={category.url} alt={category.name} />
            <p>{category.name}</p>
          </Card>
        ))}
      </Row>

      <h2>Ofertas do dia</h2>
      <Row>
        {offers.map((product) => (
          <Card key={product.id}>
            <img src={product.url} alt={product.name} />
            <p>{product.name}</p>
            <Price>{formatPrice(product.price)}</Price>
            <Button onClick={() => {
              putProductInCart(product)
              toast.success('Produto adicionado ao carrinho')
            }}>Adicionar</Button>
          </Card>
        ))}
      </Row>
    </Container>
  )
}
