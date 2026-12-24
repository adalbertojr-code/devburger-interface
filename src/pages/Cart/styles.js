import styled from 'styled-components'

export const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 24px;
  h1 { margin: 16px 0; }
  a { color: #9758a6; text-decoration: none; font-weight: 600; }
`
export const Item = styled.div`
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 12px;
  img { width: 80px; height: 60px; object-fit: cover; border-radius: 8px; }
  div { flex: 1; }
`
export const Quantity = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  button {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 1px solid #9758a6;
    background: #fff;
    color: #9758a6;
    font-size: 18px;
    cursor: pointer;
  }
`
export const Total = styled.p`
  font-size: 20px;
  font-weight: 700;
  text-align: right;
  margin: 20px 0;
`
export const Button = styled.button`
  background: #9758a6;
  color: #fff;
  border: none;
  padding: 16px;
  width: 100%;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
`
