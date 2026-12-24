import styled from 'styled-components'

export const Container = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #1f1f1f;
`
export const Form = styled.form`
  background: #fff;
  padding: 40px;
  border-radius: 12px;
  width: min(400px, 90vw);
  display: flex;
  flex-direction: column;
  gap: 8px;
  span { color: #d32f2f; font-size: 13px; min-height: 16px; }
  p { text-align: center; margin-top: 12px; }
`
export const Title = styled.h1`
  text-align: center;
  color: #9758a6;
  margin-bottom: 16px;
`
export const Input = styled.input`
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
  margin-top: 8px;
`
