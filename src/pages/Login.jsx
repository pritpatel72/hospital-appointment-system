import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function Login() {
  const [state, setState] = useState('Sign Up')
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const onSubmitHandler = async (event) => {
    event.preventDefault()

    try {
      if (state === 'Sign Up') {
        const res = await axios.post('http://localhost:5000/api/auth/register', {
          name,
          email,
          password
        })

        alert(res.data.message)
        setState('Login')
        setName('')
        setEmail('')
        setPassword('')
      } else {
        const res = await axios.post('http://localhost:5000/api/auth/login', {
          email,
          password
        })

        localStorage.setItem('token', res.data.token)
        localStorage.setItem('user', JSON.stringify(res.data.user))

        alert(res.data.message)
        navigate('/')
        window.location.reload()
      }
    } catch (error) {
      console.log("FULL ERROR:", error)
      console.log("ERROR RESPONSE:", error.response)
      console.log("ERROR DATA:", error.response?.data)
      console.log("ERROR MESSAGE:", error.message)
    
      alert(error.response?.data?.message || error.message || 'Something went wrong')
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-[#f8f8fb]'>
      <form
        onSubmit={onSubmitHandler}
        className='w-full max-w-sm bg-white border border-gray-200 rounded-2xl shadow-sm p-6'
      >
        <p className='text-xl font-semibold text-gray-700'>
          {state === 'Sign Up' ? 'Create Account' : 'Login'}
        </p>

        <p className='text-gray-500 text-sm mt-1 mb-4'>
          Please {state === 'Sign Up' ? 'sign up' : 'log in'} to book appointment
        </p>

        {state === 'Sign Up' && (
          <div className='mb-3'>
            <p className='text-xs text-gray-600 mb-1'>Full Name</p>
            <input
              type='text'
              className='w-full border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:border-indigo-500'
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
          </div>
        )}

        <div className='mb-3'>
          <p className='text-xs text-gray-600 mb-1'>Email</p>
          <input
            type='email'
            className='w-full border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:border-indigo-500'
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
        </div>

        <div className='mb-4'>
          <p className='text-xs text-gray-600 mb-1'>Password</p>
          <input
            type='password'
            className='w-full border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:border-indigo-500'
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
        </div>

        <button
          type='submit'
          className='w-full bg-indigo-500 hover:bg-indigo-600 text-white py-2 text-sm rounded transition-all duration-300'
        >
          {state === 'Sign Up' ? 'Create account' : 'Login'}
        </button>

        <p className='text-xs text-gray-600 mt-4 text-center'>
          {state === 'Sign Up' ? 'Already have an account?' : 'Create a new account?'}{' '}
          <span
            onClick={() => setState(state === 'Sign Up' ? 'Login' : 'Sign Up')}
            className='text-indigo-500 underline cursor-pointer'
          >
            {state === 'Sign Up' ? 'Login here' : 'Click here'}
          </span>
        </p>
      </form>
    </div>
  )
}

export default Login