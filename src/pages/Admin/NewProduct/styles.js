import styled from 'styled-components'

export const Container = styled.div`
  max-width: 600px;
  margin: 0 auto;
  padding: 24px;
  h1 { margin: 16px 0; }
  a { color: #9758a6; text-decoration: none; font-weight: 600; }
`
export const Form = styled.form`
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`
export const Input = styled.input`
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
`
export const Select = styled.select`
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
`
export const Button = styled.button`
  background: #9758a6;
  color: #fff;
  border: none;
  padding: 14px;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  margin-top: 10px;
`
