import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as yup from 'yup'
import { api } from '../../services/api'
import { Container, Form, Input, Button, Title } from '../Login/styles'

const schema = yup.object({
  name: yup.string().required('Nome obrigatório'),
  email: yup.string().email('Digite um e-mail válido').required('E-mail obrigatório'),
  password: yup.string().min(6, 'Mínimo 6 caracteres').required('Senha obrigatória'),
  confirmPassword: yup.string().oneOf([yup.ref('password')], 'As senhas não conferem').required('Confirme a senha'),
})

export function Register() {
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  })

  const onSubmit = async ({ name, email, password }) => {
    try {
      await api.post('/users', { name, email, password })
      toast.success('Conta criada! Faça login.')
      navigate('/login')
    } catch {
      toast.error('Não foi possível cadastrar. E-mail já existe?')
    }
  }

  return (
    <Container>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Title>Criar conta</Title>
        <label>Nome</label>
        <Input {...register('name')} />
        <span>{errors.name?.message}</span>
        <label>E-mail</label>
        <Input type="email" {...register('email')} />
        <span>{errors.email?.message}</span>
        <label>Senha</label>
        <Input type="password" {...register('password')} />
        <span>{errors.password?.message}</span>
        <label>Confirmar senha</label>
        <Input type="password" {...register('confirmPassword')} />
        <span>{errors.confirmPassword?.message}</span>
        <Button type="submit">Cadastrar</Button>
        <p>Já tem conta? <Link to="/login">Entrar</Link></p>
      </Form>
    </Container>
  )
}
