import React, { createContext, useState } from 'react'

export const DContext = createContext()

export default function MyContext(props) {
  const [cartItems, setCartItems] = useState([])
  const [cartItemsLength, setCartItemsLength] = useState(0)
    const data = {cartItems, setCartItems, cartItemsLength, setCartItemsLength}
  return (
      <DContext.Provider value={data}>
          {props.children}
    </DContext.Provider>
  )
}
