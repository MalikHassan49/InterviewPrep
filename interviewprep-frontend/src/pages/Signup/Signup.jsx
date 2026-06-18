import { useState } from 'react'
import './Signup.css'
import { registerUser } from '../../services/auth.service';

function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignUp = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Password do not match");
    }

    try {
      const response = await registerUser({
        username,
        email,
        password
      });

      console.log("Registration response: ", response);
      alert("Account created successfully!");
    } catch (error) {
      console.log(error);
      alert(error?.response?.data?.message || "Registration Failed");
    }
  }

  return (
    <form className='signup-container'>
      <h2>Create Account</h2>
      <p>Start your interview prep journey today.</p>
      <div className='input-container'>
        <label htmlFor="name">Username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
          }}
          name='name'
          placeholder='Username' />
      </div>
      <div className='email-container'>
        <label htmlFor="email">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          name='email'
          placeholder='Email' />
      </div>
      <div className='password-container'>
        <label htmlFor="password">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          name='password'
          placeholder='Password'
        />
      </div>
      <div className='confirm-password-container'>
        <label htmlFor="confirm-password">Confirm Password</label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
          }}
          name='confirm-password'
          placeholder='Confirm Password'
        />
      </div>
      <button
        type='submit'
        className='account-btn'
        onClick={handleSignUp}
      >Create Account</button>
    </form>
  )
}

export default Signup