import React from 'react'
import '../styles/auth.scss'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const Register = () => {

  const navigate = useNavigate();

  const { handleRegister, loading } = useAuth();

  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    try{
      await handleRegister({email, username, password});
      navigate('/login');
    }catch(error){
      console.log("REGISTER ERROR:", error.response?.data );
    }
  }


  return (
    <main className='auth-page'>
       <div className="form-container">
        <h1>Register</h1>
        <form onSubmit={handleSubmit} className='auth-form'>
            <input 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                type="text" 
                name='username' 
                required 
                placeholder='Enter Username' 
            />
            <input 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email" 
                name='email' 
                required 
                placeholder='Enter Your Email' 
            />
            <input 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password" 
                name='password' 
                required 
                placeholder='Enter Password' 
            />
            <button className='primary-btn'>Register</button>
        </form>
        <p>Already have an account? <Link to='/login'>Login</Link></p>
       </div>

    </main>
  )
}

export default Register
