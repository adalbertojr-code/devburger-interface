import styled from 'styled-components'

export const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 24px;
  h1 { margin: 16px 0; }
  a { color: #9758a6; text-decoration: none; font-weight: 600; }
`
export const OrderCard = styled.div`
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 16px;
  ul { margin: 12px 0; padding-left: 20px; }
`
export const StatusSelect = styled.select`
  height: 44px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid #9758a6;
  font-weight: 600;
`
