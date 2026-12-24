import styled from 'styled-components'

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
  h1 { margin: 16px 0; }
  a { color: #9758a6; text-decoration: none; font-weight: 600; }
`
export const Categories = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 24px;
`
export const CategoryButton = styled.button`
  padding: 10px 20px;
  border-radius: 20px;
  border: 1px solid #9758a6;
  background: ${({ $active }) => ($active ? '#9758a6' : '#fff')};
  color: ${({ $active }) => ($active ? '#fff' : '#9758a6')};
  cursor: pointer;
  font-weight: 600;
`
export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
`
export const Card = styled.div`
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  text-align: center;
  img { width: 100%; height: 140px; object-fit: cover; border-radius: 8px; }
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
