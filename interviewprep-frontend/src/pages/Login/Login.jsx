import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../../services/auth.service';
import './Login.css';

function Login() {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error("All field are required");
      return;
    }

    try {
      setLoading(true);
      const response = await loginUser({
        email,
        password
      });
      console.log("Login Response: ", response);
      if (response?.success) {
        setUser(response.data);
        navigate("/dashboard");
      }
    } catch (error) {
      // toast.error("Toast Test");
      toast.error(error?.response?.data?.message || "Invalid credentials");
      console.log(error);
    }
    finally {
      setLoading(false);
    }
  }
  return (
    <form
      className='layout-container'
      onSubmit={handleLogin}
    >
      <div className='login-container'>
        <h2>Sign in</h2>
        <p>Welcome back-let's get you prepped</p>
        <div className='login-email-container'>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name='email'
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            placeholder='Email'
            required />
        </div>
        <div className='login-password-container'>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            value={password}
            name='password'
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            placeholder='Password'
            required />
        </div>
        <button
          type='submit'
          className='signIn-btn'
          disabled={loading}
        >{loading ? "Signing In..." : "Sign In"}
        </button>
        <p>Don't have an account&#63;
          <Link className='signUp-btn' to="/signup">Sign Up</Link>
        </p>
      </div>
    </form>
  )
}

export default Login