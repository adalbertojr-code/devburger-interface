import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext({})

export function CartProvider({ children }) {
  const [cartProducts, setCartProducts] = useState(() => {
    const saved = localStorage.getItem('devburger:cart')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('devburger:cart', JSON.stringify(cartProducts))
  }, [cartProducts])

  const putProductInCart = (product) => {
    const index = cartProducts.findIndex((item) => item.id === product.id)
    if (index >= 0) {
      const newCart = [...cartProducts]
      newCart[index].quantity += 1
      setCartProducts(newCart)
    } else {
      setCartProducts([...cartProducts, { ...product, quantity: 1 }])
    }
  }

  const increaseProduct = (id) => {
    setCartProducts(cartProducts.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
  }

  const decreaseProduct = (id) => {
    setCartProducts(cartProducts
      .map((item) => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
      .filter((item) => item.quantity > 0))
  }

  const clearCart = () => setCartProducts([])

  return (
    <CartContext.Provider value={{ cartProducts, putProductInCart, increaseProduct, decreaseProduct, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
