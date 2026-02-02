import React from 'react'
import { useContext} from 'react'
import { useNavigate } from 'react-router-dom'
import { DContext } from '../MyContext'


export default function Header() {
    const { cartItemsLength } = useContext(DContext)
    
    const navigate = useNavigate()
   
    const logout = () => {
        navigate("/")
        localStorage.removeItem("isLoggedIn")
    }

  return (
      <div className='bg-purple-900 flex justify-around p-3'>
          <div className='flex' onClick={() => navigate("/home")} >
              <svg className='hidden sm:hidden md:block' xmlns="http://www.w3.org/2000/svg" height="50px" viewBox="0 -960 960 960" width="50px" fill="white"><path d="M280-160q-50 0-85-35t-35-85H60l18-80h113q17-19 40-29.5t49-10.5q26 0 49 10.5t40 29.5h167l84-360H262l17-80h441l-37 160h117l120 160-40 200h-80q0 50-35 85t-85 35q-50 0-85-35t-35-85H400q0 50-35 85t-85 35Zm357-280h193l4-21-74-99h-95l-28 120Zm-17-280-84 360 2-7 82-353ZM140-440v-120H40l140-200v120h100L140-440Zm140 200q17 0 28.5-11.5T320-280q0-17-11.5-28.5T280-320q-17 0-28.5 11.5T240-280q0 17 11.5 28.5T280-240Zm400 0q17 0 28.5-11.5T720-280q0-17-11.5-28.5T680-320q-17 0-28.5 11.5T640-280q0 17 11.5 28.5T680-240Z" /></svg>
              <h1 className='font-bold text-white text-[20px] ml-1 mt-1 sm:text-[25px] md:text-[30px]'>ECommerce</h1>
         </div>
          <ul className='flex justify-around mt-2 w-[50%] font-bold text-[20px]'>
              <div onClick={() => navigate("/home")} className='flex'>
                  <svg className='hidden  sm:hidden md:block' xmlns="http://www.w3.org/2000/svg" height="50px" viewBox="0 -960 960 960" width="30px" fill="white"><path d="M240-200h120v-240h240v240h120v-360L480-740 240-560v360Zm-80 80v-480l320-240 320 240v480H520v-240h-80v240H160Zm320-350Z" /></svg>
                  <li className='ml-2 text-white text-[15px] sm:text-[25px] md:text-[30px]'>Home</li>
              </div>
              <div onClick={() => navigate("/about")} className='flex'>
                  <svg className='hidden  sm:hidden md:block' xmlns="http://www.w3.org/2000/svg" height="50px" viewBox="0 -960 960 960" width="30px" fill="white"><path d="M240-80q-33 0-56.5-23.5T160-160v-480q0-33 23.5-56.5T240-720h80q0-66 47-113t113-47q66 0 113 47t47 113h80q33 0 56.5 23.5T800-640v480q0 33-23.5 56.5T720-80H240Zm0-80h480v-480h-80v80q0 17-11.5 28.5T600-520q-17 0-28.5-11.5T560-560v-80H400v80q0 17-11.5 28.5T360-520q-17 0-28.5-11.5T320-560v-80h-80v480Zm160-560h160q0-33-23.5-56.5T480-800q-33 0-56.5 23.5T400-720ZM240-160v-480 480Z" /></svg>
                  <li className='ml-2 text-white text-[15px] sm:text-[25px] md:text-[30px]'>Shop</li>
           </div>
              <div onClick={() => navigate("/cart")} className='flex'>
                  <svg className='hidden  sm:hidden md:block' xmlns="http://www.w3.org/2000/svg" height="50px" viewBox="0 -960 960 960" width="30px" fill="white"><path d="M280-80q-33 0-56.5-23.5T200-160q0-33 23.5-56.5T280-240q33 0 56.5 23.5T360-160q0 33-23.5 56.5T280-80Zm400 0q-33 0-56.5-23.5T600-160q0-33 23.5-56.5T680-240q33 0 56.5 23.5T760-160q0 33-23.5 56.5T680-80ZM246-720l96 200h280l110-200H246Zm-38-80h590q23 0 35 20.5t1 41.5L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68-39.5t-2-78.5l54-98-144-304H40v-80h130l38 80Zm134 280h280-280Z" /></svg>
                  <li className='ml-2 flex text-white text-[15px] sm:text-[25px] md:text-[30px]'>Cart
                      {
                          cartItemsLength !== 0 ? (
                              <p className=' ml-1 bg-white text-[15px] text-center text-purple-900 rounded-full pl-1 pr-1 h-[20px]'>{cartItemsLength}</p>
                          ) : null
                    }
                  </li>
            </div>
          </ul>
          <button onClick={() => logout()} className='bg-white p-2 m-2 rounded-md hover:bg-purple-200 sm:text-[15px]'>Logout</button>
    </div>
  )
}
