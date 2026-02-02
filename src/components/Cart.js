import React, { useContext } from 'react'
import Header from './Header'
import { DContext } from '../MyContext'
import { useNavigate } from 'react-router-dom'

export default function Cart() {
    const { cartItems, setCartItems } = useContext(DContext)
    const { cartItemsLength, setCartItemsLength } = useContext(DContext)
    
    const navigate = useNavigate()
   
    const deleteCartItem = (id) => {
        const filterCartItem = cartItems.filter(eachItem => eachItem.id !== id)
        setCartItems(filterCartItem)
        setCartItemsLength(cartItemsLength-1)
    }

  return (
      <>
          <Header />
          <div className='cart-bg-container p-3'>
              <h1 className='font-bold text-white text-[30px] mt-3 text-center'>Ready to Buy!!!</h1>
              {cartItems.length !== 0 ? (
                  <ul className='flex flex-wrap'>
                      {
                          cartItems.map(eachItem => (
                              <li className='bg-slate-50 p-3 shadow-sm w-[80%] shadow-gray-500 rounded-md m-3 sm:w-[40%] md:w-[30%]'>
                                  <button className='ml-auto' onClick={() => deleteCartItem(eachItem.id)}>
                                      <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#b30000"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z" /></svg>
                                  </button>
                                  <div className='flex justify-center'>
                                      <img className='h-[100px]' src={eachItem.image} alt={eachItem.topic} />
                                  </div>
                                  <h1 className='font-bold text-center'>{eachItem.title}</h1>
                                  <p className='font-bold text-gray-400 text-center'>Category: {eachItem.category}</p>
                                  <p className='text-gray-700 font-bold font-sans text-center'>${eachItem.price}</p>
                                  <div className='text-center'>
                                      <button className='bg-cyan-900 text-white p-2 m-2 rounded-md'>Buy Now</button>
                                  </div>
                              </li>
                          ))
                  }
              </ul>
              ) : (
                      <div className='text-center'>
                          <h1 className='font-bold text-[30px] text-red-800 mt-52'>Your Cart is Empty!</h1>
                          <button onClick={() => navigate("/home")} className='bg-cyan-900 text-white p-2 m-2 rounded-md hover:bg-purple-900'>Buy Something...</button>
                          </div>
              )}
          </div>
      </>
  )
}
