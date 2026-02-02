import React from 'react'
import Header from './Header'
import OnlineDeliveryImg from "../accets/OnlineDeliveryImg.jpg"
import Mobile from "../accets/Mobile.jpg"
import Laptop from "../accets/Laptop.jpg"
import Watch from "../accets/Watch.jpg"


export default function About() {
    return (
        <>
            <Header/>
            <div className='bg-purple-100 p-4 flex flex-col justify-start items-center'>
      
                <div className='carousel slide w-full' id="carouselExampleIndicators" class="carousel slide">
                    <div class="carousel-indicators">
                        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
                        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
                    </div>
                    <div class="carousel-inner">
                        <div class="carousel-item active">
                            <img src={Mobile} class="d-block w-100 h-[200px]" alt="..."/>
                        </div>
                        <div class="carousel-item">
                            <img src={Laptop} class="d-block w-100  h-[200px]" alt="..."/>
                        </div>
                        <div class="carousel-item">
                            <img src={Watch} class="d-block w-100  h-[200px]" alt="..."/>
                        </div>
                    </div>
                    <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Previous</span>
                    </button>
                    <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Next</span>
                    </button>
                </div>
                

                <div className='flex justify-between mt-6 h-[300px] p-3 w-[70%] bg-white rounded-lg shadow-md shadow-gray-700 sm:w-[80%]'>
                    <img className='h-[280px] w-full sm:w-[50%]' src={OnlineDeliveryImg} alt="online delivery" />
                    <div className='flex flex-col justify-center ml-5'>
                        <h1 className='font-bold text-[25px] sm:text-[20px] md:text-[22px] lg:text-[25px]'>Your One-Stop Online Shopping Destination</h1>
                        <p className='font-bold text-pink-900 text-[18px] mt-3  sm:text-[15px] md:text-[16px] lg:text-[18px]'>Shop from a wide range of products for women, men and kids at the best prices from R&B Fashion, India's biggest online clothing store.
                            online shopping from www.randbfashion.in
                            Free delivery over ₹499, 14-day returns</p>
                    </div>
                </div> 

                <div className='flex justify-around mt-6 h-[300px] p-3 w-[70%] bg-white rounded-lg shadow-md shadow-gray-700  sm:w-[80%]'>
                    
                    <div className='w-[30%] ml-4'>
                        <div className='flex justify-center'>
                            <svg className='mt-1' xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="gray"><path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Zm0-108q96-86 158-147.5t98-107q36-45.5 50-81t14-70.5q0-60-40-100t-100-40q-47 0-87 26.5T518-680h-76q-15-41-55-67.5T300-774q-60 0-100 40t-40 100q0 35 14 70.5t50 81q36 45.5 98 107T480-228Zm0-273Z" /></svg>
                            <h1 className='font-bold text-gray-600 text-[20px] ml-2 sm:text-[15px]  md:text-[17px] lg:text-[20px]'>Our Mission</h1>
                        </div>
                        <hr className='bg-gray-700 h-[1.4px]  mt-3' />
                        <ul className='mt-6 ml-5'>
                            <li className='flex mt-4'>
                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="green"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z" /></svg>
                                <p className='ml-2 text-[16px] font-[500] sm:text-[13px] md:text-[14px] lg:text-[16px]'>Quality Products</p>
                            </li>
                            <li className='flex mt-4'>
                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="green"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z" /></svg>
                                <p className='ml-2 text-[16px] font-[500]  sm:text-[13px] md:text-[14px] lg:text-[16px]'>Fast and secure shipping</p>
                            </li>
                            <li className='flex  mt-4'>
                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="green"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z" /></svg>
                                <p className='ml-2 text-[16px] font-[500]  sm:text-[13px] md:text-[14px] lg:text-[16px]'>Customer satisfaction</p>
                            </li>

                        </ul>
                    </div>
                    <div className='w-[30%] ml-4'>
                        <div className='flex justify-center'>
                            <svg className='mt-1' xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="gray"><path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Zm0-108q96-86 158-147.5t98-107q36-45.5 50-81t14-70.5q0-60-40-100t-100-40q-47 0-87 26.5T518-680h-76q-15-41-55-67.5T300-774q-60 0-100 40t-40 100q0 35 14 70.5t50 81q36 45.5 98 107T480-228Zm0-273Z" /></svg>
                            <h1 className='font-bold text-gray-600 text-[20px] ml-2 sm:text-[15px]  md:text-[17px] lg:text-[20px]'>Our Values</h1>
                        </div>
                        <hr className='bg-gray-700 h-[1.4px]  mt-3' />
                        <ul className='mt-6 ml-5'>
                            <li className='flex mt-4'>
                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="green"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z" /></svg>
                                <p className='ml-2 text-[16px] font-[500] sm:text-[13px] md:text-[14px] lg:text-[16px]'>Quality Products</p>
                            </li>
                            <li className='flex mt-4'>
                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="green"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z" /></svg>
                                <p className='ml-2 text-[16px] font-[500] sm:text-[13px] md:text-[14px] lg:text-[16px]'>Fast and secure shipping</p>
                            </li>
                            <li className='flex  mt-4'>
                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="green"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z" /></svg>
                                <p className='ml-2 text-[16px] font-[500] sm:text-[13px] md:text-[14px] lg:text-[16px]'>Customer satisfaction</p>
                            </li>

                        </ul>
                    </div>
                    <div className='w-[30%] ml-4'>
                        <div className='flex justify-center'>
                            <svg className='mt-1' xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="gray"><path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Zm0-108q96-86 158-147.5t98-107q36-45.5 50-81t14-70.5q0-60-40-100t-100-40q-47 0-87 26.5T518-680h-76q-15-41-55-67.5T300-774q-60 0-100 40t-40 100q0 35 14 70.5t50 81q36 45.5 98 107T480-228Zm0-273Z" /></svg>
                            <h1 className='font-bold text-gray-600 text-[20px] ml-2 sm:text-[15px]  md:text-[17px] lg:text-[20px]'>Why choose us?</h1>
                        </div>
                        <hr className='bg-gray-700 h-[1.4px]  mt-3' />
                        <ul className='mt-6 ml-5'>
                            <li className='flex mt-4'>
                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="green"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z" /></svg>
                                <p className='ml-2 text-[16px] font-[500] sm:text-[13px] md:text-[14px] lg:text-[16px]'>Quality Products</p>
                            </li>
                            <li className='flex mt-4'>
                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="green"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z" /></svg>
                                <p className='ml-2 text-[16px] font-[500] sm:text-[13px] md:text-[14px] lg:text-[16px]'>Fast and secure shipping</p>
                            </li>
                            <li className='flex  mt-4'>
                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="green"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z" /></svg>
                                <p className='ml-2 text-[16px] font-[500] sm:text-[13px] md:text-[14px] lg:text-[16px]'>Customer satisfaction</p>
                            </li>

                        </ul>
                    </div>
                </div>
     </div>
        </>
  )
}
