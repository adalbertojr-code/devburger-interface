import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as yup from 'yup'
import { api } from '../../services/api'
import { Container, Form, Input, Button, Title } from './styles'

const schema = yup.object({
  email: yup.string().email('Digite um e-mail válido').required('E-mail obrigatório'),
  password: yup.string().min(6, 'Mínimo 6 caracteres').required('Senha obrigatória'),
})

export function Login() {
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  })

  const onSubmit = async ({ email, password }) => {
    try {
      const { data } = await api.post('/session', { email, password })
      localStorage.setItem('devburger:userData', JSON.stringify(data))
      toast.success('Seja bem-vindo!')
      navigate('/')
    } catch {
      toast.error('E-mail ou senha incorretos')
    }
  }

  return (
    <Container>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Title>DevBurger</Title>
        <label>E-mail</label>
        <Input type="email" {...register('email')} />
        <span>{errors.email?.message}</span>
        <label>Senha</label>
        <Input type="password" {...register('password')} />
        <span>{errors.password?.message}</span>
        <Button type="submit">Entrar</Button>
        <p>Não tem conta? <Link to="/cadastro">Cadastre-se</Link></p>
      </Form>
    </Container>
  )
}
