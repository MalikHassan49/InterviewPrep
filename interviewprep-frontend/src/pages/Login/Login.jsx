import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../../services/auth.service';
import './Login.css';
import { Mail, MessagesSquare, Sparkles, WandSparkles } from 'lucide-react';
import padImg from "../../assets/pad_img.png";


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
      toast.error(error?.response?.data?.message || "Invalid credentials");
    }
    finally {
      setLoading(false);
    }
  }
  return (
    <div className='layout-container'>
        {/* <div className='login-page-left-container'>
          <div className='hero-logo'>
            <div className='logo-icon'>
              <Sparkles size={18} />
            </div>
            <h2>InterviewPrep</h2>
          </div>
          <h1>Ace Your Next <br />Interview</h1>
          <p>Prepare smarter, not harder, Get AI-powered <br /> feedback, mock interviews and real-time improvements.</p>
          <div className='functionalities-container'>
            <div className='functionality'>
              <div>
                <Mail />
              </div>
              <div>
                <h3>AI-Powered Feedback</h3>
                <p>Get actionable insights to improve.</p>
              </div>
            </div>
            <div className='functionality'>
              <div>
                <MessagesSquare />
              </div>
              <div>
                <h3>AI-Powered Feedback</h3>
                <p>Get actionable insights to improve.</p>
              </div>
            </div>
            <div className='functionality'>
              <div>
                <WandSparkles />
              </div>
              <div>
                <h3>AI-Powered Feedback</h3>
                <p>Get actionable insights to improve.</p>
              </div>
            </div>
          </div>
          <div className='pad-img-container'>
            <img src={padImg} alt="" />
          </div>
        </div> */}
          <form
            onSubmit={handleLogin}
          >
            <div className='login-container'>
              <div className='interview-login-logo'>
                <div className='logo-icon'>
                  <Sparkles size={18} />
                </div>
                <h2>InterviewPrep</h2>
              </div>
              <h3>Sign in</h3>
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
      </div>
  )
}

export default Login