import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { api } from '../../../services/api'
import { Container, Form, Input, Select, Button } from './styles'

export function NewProduct() {
  const [categories, setCategories] = useState([])
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [offer, setOffer] = useState(false)
  const [file, setFile] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    async function loadCategories() {
      const { data } = await api.get('/categories')
      setCategories(data)
    }
    loadCategories()
  }, [])

  const onSubmit = async (event) => {
    event.preventDefault()
    const formData = new FormData()
    formData.append('name', name)
    formData.append('price', Math.round(Number(price.replace(',', '.')) * 100))
    formData.append('category_id', categoryId)
    formData.append('offer', offer)
    formData.append('file', file)

    try {
      await api.post('/products', formData)
      toast.success('Produto cadastrado!')
      navigate('/admin/produtos')
    } catch {
      toast.error('Erro ao cadastrar o produto')
    }
  }

  return (
    <Container>
      <Link to="/admin/produtos">Voltar</Link>
      <h1>Novo produto</h1>
      <Form onSubmit={onSubmit}>
        <label>Nome</label>
        <Input value={name} onChange={(e) => setName(e.target.value)} required />
        <label>Preço (ex.: 29,90)</label>
        <Input value={price} onChange={(e) => setPrice(e.target.value)} required />
        <label>Categoria</label>
        <Select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required>
          <option value="">Selecione</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </Select>
        <label>Foto</label>
        <Input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} required />
        <label>
          <input type="checkbox" checked={offer} onChange={(e) => setOffer(e.target.checked)} />
          {' '}Produto em oferta
        </label>
        <Button type="submit">Cadastrar</Button>
      </Form>
    </Container>
  )
}
