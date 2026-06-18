import { useState } from 'react';
import { loginUser } from '../../services/auth.service';
import './Login.css';

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await loginUser({
        email,
        password
      });
      console.log("Login Response: ", response);
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <form className='layout-container'>
      <div className='login-container'>
        <h2>Sign in</h2>
        <p>Welcome back-let's get you prepped</p>
        <div className='email-container'>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            placeholder='Email'
            required />
        </div>
        <div className='password-container'>
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            placeholder='Password'
            required />
        </div>
        <button
          type='submit'
          onClick={handleLogin}
          className='signIn-btn'
        >Sign in
        </button>
        <p>Don't have an account&#63; <a href="">Sign Up</a></p>
      </div>
    </form>
  )
}

export default Login