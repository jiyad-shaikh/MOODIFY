import React from 'react'
import '../styles/auth.scss'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const { loading , handleLogin } = useAuth();

  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');

  async function handleSubmit(e) {
      e.preventDefault();

      try {
          await handleLogin({ username, email, password });
          navigate('/');
      } catch (error) {
          console.log("LOGIN ERROR:", error.response?.data);
      }
  }

  return (
    <main className='auth-page'>
       <div className="form-container">
        <h1>Login</h1>
        <form onSubmit={handleSubmit} className='auth-form'>
            <input 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              type="text" 
              name='username' 
              placeholder='Enter Username' 
            />

            <input 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="text" 
              name='email' 
              placeholder='Enter Email' 
            />

            <input 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password" 
                name='password' 
                required 
                placeholder='Password' 
            />

            <button className='primary-btn'>Login</button>
        </form>
        <p>Don't have an account? <Link to='/register'>Register</Link></p>
       </div>

    </main>
  )
}

export default Login
