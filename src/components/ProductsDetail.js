import React, { useEffect, useState } from 'react'
import Header from './Header'
import { useNavigate, useParams } from 'react-router-dom'

export default function ProductsDetail() {
    const [productDetail, setProductDetail] = useState({})

    const navigate = useNavigate()

    const {id} = useParams()
    
    useEffect(() => {
        getProductDetails()
    },[])

    const getProductDetails = async() => {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`)
        if (response.ok === true) {
            const data = await response.json()
            setProductDetail(data)
        }
   }

  return (
      <>
          <Header/>
          <div className='productDe-bg-container p-3 flex flex-col justify-center items-center'>
              <h1 className='font-bold text-white text-[30px] mt-3 mb-3'>Product Details</h1>
              <div className='bg-white rounded-lg w-[50%] text-center p-4'>
                  <div className='flex justify-center items-center'>
                      <img className='h-[250px]' src={productDetail.image} alt={productDetail.title} />
                  </div>
                  <h1 className='font-bold  mt-2'>{productDetail.title}</h1>
                  <p className='font-bold text-gray-400  mt-2'>{productDetail.category}</p>
                  <p className='font-bold text-emerald-800  mt-2'><span className='text-black'>About Product:</span> {productDetail.description}</p>
                  <p className='text-gray-700 font-bold font-sans mt-2'>Price: $ {productDetail.price}</p>
              </div>
              <button onClick={() => navigate("/home")} className='bg-cyan-900 text-white p-2 m-2 rounded-md w-[100px] text-[20px] mt-4'>Back</button>
          </div>
    </>
  )
}
