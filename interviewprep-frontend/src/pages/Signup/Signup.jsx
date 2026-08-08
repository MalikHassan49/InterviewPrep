import { useState } from 'react'
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import './Signup.css'
import { registerUser } from '../../services/auth.service';
import { useAuth } from '../../hooks/useAuth';
import { Sparkles } from 'lucide-react';

function Signup() {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    console.log({
      username,
      email,
      password,
      confirmPassword
    });

    if (!username.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      toast.error("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Password do not match");
      return;
    }

    try {
      setLoading(true);
      const response = await registerUser({
        username,
        email,
        password
      });

      console.log("Registration response: ", response);
      toast.success("Account created successfully!");
      if (response?.success) {
        setUser(response?.data);
        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Registration Failed");
    }
    finally {
      setLoading(false);
    }
  };

  return (
    <div className='layout-container'>
      <div className='interview-login-logo'>
        <div className='logo-icon'>
          <Sparkles size={18} />
        </div>
        <h2>InterviewPrep</h2>
      </div>
      <form
        className='signup-container'
        onSubmit={handleSignUp}
      >
        <h2>Create Account</h2>
        <p>Start your interview prep journey today.</p>
        <div className='input-container'>
          <label htmlFor="username">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
            }}
            name='username'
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
          disabled={loading}
        >{loading ? "Creating..." : "Create Account"}</button>
      </form>
    </div>
  )
}

export default Signup