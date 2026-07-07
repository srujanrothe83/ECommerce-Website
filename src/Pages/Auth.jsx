import React, { useContext, useState } from 'react'
import { useForm } from 'react-hook-form'
import { AuthContext } from '../Data/AuthContext'
import { useNavigate } from 'react-router-dom'

const Auth = () => {
    const Navigate = useNavigate()
    const [mode, setmode] = useState("signup")
    const [error, setError] = useState(null)
    const changeMode = ()=>{
        mode=== "signup" ? setmode("login") : setmode("signup")
    }
    const {register , handleSubmit, formState: { errors }} = useForm()
    const { signUp, logout,login,  user } = useContext(AuthContext)

    function submit(data){
        setError(null)
        let result;
        if(mode === 'signup'){
            result = signUp(data.email , data.password)
        } else{
        result = login(data.email , data.password)
        }
        if (!result.success){
            setError(result.error)
        }else{
            Navigate('/')
        }
        

    }
    


  return (  
    <div className='flex justify-center items-center'>
        <div className='mt-4 mx-10 h-130 w-full flex flex-col  items-center'>
            <h2 className='text-5xl font-semibold mt-6 text-gray-800'>{mode === 'signup' ? <span>SignUp</span> : <span>LogIn</span>}</h2>
            <div className='h-[1.1px] bg-gray-400 mx-2 mt-8 mb-10 w-[80%]'></div>
            {user && <p>{user.email}</p>}

            <div className='text-red-700 text-lg'>{error}</div>

            <form className='lg:w-[25vw] mt-6 w-full' onSubmit={handleSubmit(submit)}>
                <label htmlFor="email" className='text-medium'>Email</label>
                {errors.email && (
                    <span className='text-[12px] ml-3 text-red-600'>{errors.email.message}</span>
                )}
                <input type="email" id='email' className='border border-gray-400 rounded outline-0 block mt-2 mb-6 w-full h-8 p-5 focus:ring-4 focus:ring-blue-300 focus:border-blue-500' placeholder='example@gmail.com' {...register('email', {required : "Email must be required"})}/>

                <label htmlFor="password" className='text-medium'>Password</label>
                {errors.password && (
                    <span className='text-[12px] ml-3 text-red-600'>{errors.password.message}</span>
                )}
                <input type="password" id='password' className='border border-gray-400 rounded outline-0 block mt-2 mb-2  w-full h-8 p-5 focus:ring-4 focus:ring-blue-300 focus:border-blue-500' placeholder='Donald@123' {...register('password', {required: "Password must be required.." , minLength:{
                    value : 6,
                    message : "Password must be at least 6 characters"
                },
                maxLength : {
                    value : 12,
                    message : "Password must be less than 12 characters"
                }
                })}/>
                
               
                <p className='text-sm text-gray-800 ml-3'>{mode === 'signup' ? <span>Already a user?</span>:<span>Create new account.</span>} 
                <span className='text-blue-700 hover:underline cursor-pointer' onClick={changeMode}>{mode === 'signup' ? <span>login</span> : <span>Signup</span>}</span></p>



                <div className='flex justify-center mt-4'>
                <button type='submit' className='bg-gray-800 text-white px-4 py-2 rounded-lg font-medium hover:bg-black transition-all duration-300 cursor-pointer flex gap-2'>{mode === 'signup' ? <span>Signup</span> : <span>LogIn</span>}</button></div>
            </form>
        </div>
    </div>
  )
}

export default Auth