import React, { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

export default function Login() {
    const [name, setName] = useState("")
    const [password, setPassword] = useState("")
    const [nameErr, setNameErr] = useState("")
    const [passErr, setPassErr] = useState("")

    const [regName, setRegName] = useState("")
    const [regEmail, setRegEmail] = useState("")
    const [regPhoneNo, setRegPhoneNo] = useState("")
    const [regNameErr, setRegNameErr] = useState("")
    const [regEmailErr, setRegEmailErr] = useState("")
    const [regPhoneNoErr, setRegPhoneNoErr] = useState("")

    const navigate = useNavigate()

    let isLoggedIn = localStorage.getItem("isLoggedIn")

    const submitLoginForm = (event) => {
        event.preventDefault()
        const nameRef = /^[A-Za-z]+$/
        const passwordRef = /^[A-Za-z0-9]\w{7}$/
        if (!nameRef.test(name)) {
            setNameErr("Enter valid name")
        }
        if (!passwordRef.test(password)) {
            setPassErr("Enter valid password")
        }
        else if (name === "keerthi" && password === "ABCabc12") {
            localStorage.setItem('isLoggedIn', true)
            navigate("/home",{replace: true})
        } else {
            alert("Enter valid Name and password")
        }
        
    }

    const submitRegisterForm = (event) => {
        event.preventDefault()
        const regNameRef = /^[A-Za-z]+$/
        const regPhoneNoRef = /^[6-9]\d{9}$/
        const regEmailRef = /^[A-Za-z0-9]\w*@gmail\.com$/
        if (!regNameRef.test(regName)) {
            setRegNameErr("Enter Valid Name")
        } else {
            setRegNameErr("")
        } if (!regPhoneNoRef.test(regPhoneNo)) {
            setRegPhoneNoErr("Enter Valid Phone Number")
        } else {
            setRegPhoneNoErr("")
        } if (!regEmailRef.test(regEmail)) {
            setRegEmailErr("Enter Valid Email")
        } else {
            setRegEmailErr("")
        }
    }

    const renderLoginPage = () => (
        <div className='login-bg-container p-3 flex flex-col justify-center items-center'>
            <h1 className='text-purple-900 text-[40px] font-bold text-center'>Welcome Back!</h1>
            <form onSubmit={(event) => submitLoginForm(event)} className='bg-white p-3 flex flex-col w-[80%] rounded-lg sm:w-[60%] md:w-[40%]'>
                <h1 className='text-[25px] text-purple-900 font-bold m-3'>Login!</h1>
                <input onChange={(event) => setName(event.target.value)} value={name} type='text' className='p-1 w-[80%] m-2 rounded-md border-[0.5px] border-gray-700 sm:w-[40%] md:w-[60%]' placeholder='Enter user name' />
                <p className='font-bold text-red-700'>{nameErr}</p>
                <input onChange={(event) => setPassword(event.target.value)} value={password} type='password' className='p-1 w-[80%] m-2 rounded-md border-[0.5px] border-gray-700 sm:w-[40%] md:w-[60%]' placeholder='Enter your password' />
                <p className='font-bold text-red-700'>{passErr}</p>
                <div className='m-3 flex'>
                    <input type="checkbox" id='checkbox' />
                    <label className='ml-2 text-gray-500 font-bold' htmlFor='checkbox'>Remember Me</label>
                </div>
                <p className='text-cyan-900 font-bold m-3'>Forget Password?</p>
                <div>
                    <button type='submit' className='bg-cyan-900 text-white p-2 m-2 rounded-md w-[80px] hover:bg-purple-900'>Login</button>
                </div>
            </form>

            <form onSubmit={(event) => submitRegisterForm(event)} className='bg-white p-3 flex flex-col w-[80%] rounded-lg mt-4 sm:w-[60%] md:w-[40%]'>
                <div className='flex justify-center'>
                    <svg className='mt-1' xmlns="http://www.w3.org/2000/svg" height="50px" viewBox="0 -960 960 960" width="30px" fill="purple"><path d="M440-600v-120H320v-80h120v-120h80v120h120v80H520v120h-80ZM280-80q-33 0-56.5-23.5T200-160q0-33 23.5-56.5T280-240q33 0 56.5 23.5T360-160q0 33-23.5 56.5T280-80Zm400 0q-33 0-56.5-23.5T600-160q0-33 23.5-56.5T680-240q33 0 56.5 23.5T760-160q0 33-23.5 56.5T680-80ZM40-800v-80h131l170 360h280l156-280h91L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68.5-39t-1.5-79l54-98-144-304H40Z" /></svg>
                    <h1 className='text-[20px] text-purple-900 font-bold m-3'>eCommerce Registration</h1>
                </div>
                <hr className='bg-gray-500 h-[1px]' />
                <p className='text-gray-600 font-bold text-center'>Create your account to get started</p>
                <div className='flex mt-2'>
                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="gray"><path d="M480-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM160-160v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q66 0 130 15.5T736-378q29 15 46.5 43.5T800-272v112H160Zm80-80h480v-32q0-11-5.5-20T700-306q-54-27-109-40.5T480-360q-56 0-111 13.5T260-306q-9 5-14.5 14t-5.5 20v32Zm240-320q33 0 56.5-23.5T560-640q0-33-23.5-56.5T480-720q-33 0-56.5 23.5T400-640q0 33 23.5 56.5T480-560Zm0-80Zm0 400Z" /></svg>
                    <label className='text-gray-600 font-bold' htmlFor='fullname'>Full name:-</label>
                    <input onChange={(event) => setRegName(event.target.value)} value={regName} id='fullname' type='text' className='border-[1px] border-gray-500 ml-3 rounded-md' />
                    <p className='font-bold text-red-700'>{regNameErr}</p>
                </div>
                <div className='flex mt-2'>
                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="gray"><path d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm320-280L160-640v400h640v-400L480-440Zm0-80 320-200H160l320 200ZM160-640v-80 480-400Z" /></svg>
                    <label className='text-gray-600 font-bold' htmlFor='fullname'>Email:-</label>
                    <input onChange={(event) => setRegEmail(event.target.value)} value={regEmail} id='fullname' type='text' className='border-[1px] border-gray-500 ml-3 rounded-md' />
                    <p className='font-bold text-red-700'>{regEmailErr}</p>
                </div>
                <div className='flex mt-2'>
                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="gray"><path d="M760-480q0-117-81.5-198.5T480-760v-80q75 0 140.5 28.5t114 77q48.5 48.5 77 114T840-480h-80Zm-160 0q0-50-35-85t-85-35v-80q83 0 141.5 58.5T680-480h-80Zm198 360q-125 0-247-54.5T329-329Q229-429 174.5-551T120-798q0-18 12-30t30-12h162q14 0 25 9.5t13 22.5l26 140q2 16-1 27t-11 19l-97 98q20 37 47.5 71.5T387-386q31 31 65 57.5t72 48.5l94-94q9-9 23.5-13.5T670-390l138 28q14 4 23 14.5t9 23.5v162q0 18-12 30t-30 12ZM241-600l66-66-17-94h-89q5 41 14 81t26 79Zm358 358q39 17 79.5 27t81.5 13v-88l-94-19-67 67ZM241-600Zm358 358Z" /></svg>
                    <label className='text-gray-600 font-bold' htmlFor='fullname'>Phone No:-</label>
                    <input onChange={(event) => setRegPhoneNo(event.target.value)} value={regPhoneNo} id='fullname' type='text' className='border-[1px] border-gray-500 ml-3 rounded-md' />
                    <p className='font-bold text-red-700'>{regPhoneNoErr}</p>
                </div>
                <div className='flex mt-2'>
                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="gray"><path d="M472-159q-33 0-56.5-24T392-240q0-33 23.5-56.5T472-320l24-23q8-8 18.5-12.5T536-360q23 0 39.5 17t16.5 40v17q0 20 13 33t33 13q15 0 27-9t17-23l12-33q9-24 29-39.5t46-15.5q11-28 17.5-58t6.5-62q0-89-44.5-162.5T632-758v38q0 33-23.5 56.5T552-640h-40v80q0 17-11.5 28.5T472-520h-40v68q0 22-15 37t-37 15q-14 0-25.5-6T336-423l-64-97h-40v40q0 31-21 53t-50 26q26 104 112.5 173T472-159Zm80-241q-17 0-28.5-11.5T512-440q0-17 11.5-28.5T552-480h40q17 0 28.5 11.5T632-440q0 17-11.5 28.5T592-400h-40Zm93-120q-20 0-31.5-15.5T608-570l15-44q4-12 14-19t22-7q20 0 31.5 15.5T696-590l-15 44q-4 12-14 19t-22 7ZM472-80q-83 0-156-31.5T189-197q-54-54-85.5-127T72-480q0-83 31.5-156T189-763q54-54 127-85.5T472-880q83 0 156 31.5T755-763q54 54 85.5 127T872-480q0 83-31.5 156T755-197q-54 54-127 85.5T472-80Z" /></svg>
                    <label htmlFor='country' className='text-gray-600 font-bold'>Select Your Country:-</label>
                    <select id="country" className='border-[1px] border-gray-500 ml-3 rounded-md'>
                        <option>India</option>
                        <option>America</option>
                        <option>Australia</option>
                    </select>
                </div>
                <div className='mt-2'>
                    <input type='checkbox' id='conditions' />
                    <label htmlFor='conditions' className='text-black font-bold ml-2'>I agree to the <span className='text-cyan-600'>Terms</span> and <span className='text-cyan-600'>Conditions</span></label>
                </div>
                <button className='bg-cyan-900 text-white p-2 m-2 rounded-md w-[80px] hover:bg-purple-900'>Sign Up</button>
            </form>

        </div>
    )

    return isLoggedIn ? < Navigate to="/home" replace /> : renderLoginPage()
}
