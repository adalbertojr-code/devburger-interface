import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useCart } from '../../contexts/CartContext'
import { api } from '../../services/api'
import { Container, Categories, CategoryButton, Grid, Card, Price, Button } from './styles'

export function Menu() {
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [activeCategory, setActiveCategory] = useState(0)
  const { putProductInCart } = useCart()

  useEffect(() => {
    async function loadData() {
      const { data: categoriesData } = await api.get('/categories')
      const { data: productsData } = await api.get('/products')
      setCategories([{ id: 0, name: 'Todas' }, ...categoriesData])
      setProducts(productsData)
    }
    loadData()
  }, [])

  const filtered = activeCategory === 0
    ? products
    : products.filter((product) => product.category_id === activeCategory)

  const formatPrice = (price) =>
    (price / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

  return (
    <Container>
      <Link to="/">Voltar</Link>
      <h1>Cardápio</h1>
      <Categories>
        {categories.map((category) => (
          <CategoryButton
            key={category.id}
            $active={category.id === activeCategory}
            onClick={() => setActiveCategory(category.id)}
          >
            {category.name}
          </CategoryButton>
        ))}
      </Categories>
      <Grid>
        {filtered.map((product) => (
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
      </Grid>
    </Container>
  )
}
