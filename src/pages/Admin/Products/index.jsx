import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../../services/api'
import { Container, Table } from './styles'

export function Products() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    async function loadProducts() {
      const { data } = await api.get('/products')
      setProducts(data)
    }
    loadProducts()
  }, [])

  const formatPrice = (price) =>
    (price / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

  return (
    <Container>
      <Link to="/">Voltar</Link>
      <h1>Produtos</h1>
      <Link to="/admin/novo-produto">Novo produto</Link>
      <Table>
        <thead>
          <tr>
            <th>Foto</th>
            <th>Nome</th>
            <th>Categoria</th>
            <th>Preço</th>
            <th>Oferta</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td><img src={product.url} alt={product.name} /></td>
              <td>{product.name}</td>
              <td>{product.category?.name}</td>
              <td>{formatPrice(product.price)}</td>
              <td>{product.offer ? 'Sim' : 'Não'}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  )
}
