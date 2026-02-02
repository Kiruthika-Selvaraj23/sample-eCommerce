import React, { useContext, useEffect, useState } from 'react'
import Header from './Header'
import ShoppingVdo from '../accets/ShoppingVdo.mp4'
import { DContext } from '../MyContext'
import { useNavigate } from 'react-router-dom'


export default function Home() {
    const [shopItems, setShopItems] = useState([])
    const [searchInput, setSearchInput] = useState("")

    const { cartItemsLength, setCartItemsLength } = useContext(DContext)


    const naviigate = useNavigate()

    const { setCartItems } = useContext(DContext)

    useEffect(() => {
        getShopItems()
    }, [])

    const getShopItems = async () => {
        const response = await fetch("https://fakestoreapi.com/products")
        if (response.ok === true) {
            const data = await response.json()
            setShopItems(data)
        }
    }

    const clickAddtoCart = (item) => {
        setCartItems(prev => [...prev, item])
        setCartItemsLength(cartItemsLength + 1)
    }

    const searchResult = shopItems.filter(each => each.title.toLowerCase().includes(searchInput))


    return (
        <>
            <Header />
            <div className='bg-purple-100 p-3'>
                <video className='w-full object-cover h-[350px]' autoPlay muted loop>
                    <source src={ShoppingVdo} type="video/mp4" />
                </video>
                <div className='flex justify-between'>
                    <h1 className='font-bold text-purple-900 text-[30px] mt-3 sm:text-[20px] md:text-[30px]'>Featured Products:</h1>
                    <div className='flex relative'>
                        <label className='text-[22px] mt-3 mr-3 text-purple-900 font-bold sm:text-[18px] md:text-[22px]' htmlFor='search'>Search:-</label>
                        <input onChange={(event) => setSearchInput(event.target.value)} value={searchInput} id='search' type='search' className=' h-[30px] w-[200px] mt-4 border-0 rounded-md focus:bg-purple-200' />
                        <button onClick={() => searchResult} className='sm:mt-2 md:mt-0 '>
                            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0  -960 960 960" width="24px" className='absolute  top-[18px]  right-2 ' fill="purple"><path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" /></svg>
                        </button>
                    </div>
                </div>
                <ul className='flex flex-wrap'>
                    {
                        searchResult.map(eachItem => (
                            <li className='bg-slate-50 p-3 shadow-sm text-center w-[80%] shadow-gray-500 rounded-md m-3 sm:w-[40%] md:w-[30%]'>
                                <div onClick={() => naviigate(`/itemDetails/${eachItem.id}`)} >
                                    <div className='flex justify-center'>
                                        <img className='h-[100px]' src={eachItem.image} alt={eachItem.topic} />
                                    </div>
                                    <h1 className='font-bold'>{eachItem.title}</h1>
                                    <p className='font-bold text-gray-400'>Category: {eachItem.category}</p>
                                    <p className='text-gray-700 font-bold font-sans'>${eachItem.price}</p>
                                </div>
                                <button onClick={() => clickAddtoCart(eachItem)} className='bg-cyan-900 text-white p-2 m-2 rounded-md hover:bg-purple-900'>Add to cart</button>
                            </li>
                        ))
                    }
                </ul>
            </div>
        </>
    )
}
