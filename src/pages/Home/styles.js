import styled from 'styled-components'

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
  h2 { margin: 32px 0 16px; }
`
export const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  nav { display: flex; gap: 20px; align-items: center; }
  a { text-decoration: none; color: #1f1f1f; font-weight: 600; }
`
export const Title = styled.h1`
  color: #9758a6;
`
export const Row = styled.div`
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding-bottom: 12px;
`
export const Card = styled.div`
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  min-width: 200px;
  text-align: center;
  img { width: 160px; height: 120px; object-fit: cover; border-radius: 8px; }
`
export const Price = styled.p`
  font-weight: 700;
  margin: 8px 0;
`
export const Button = styled.button`
  background: #9758a6;
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
`
