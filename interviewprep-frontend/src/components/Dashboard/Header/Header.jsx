import './Header.css'
import { useAuth } from '../../../hooks/useAuth'

function Header() {
  const { user } = useAuth();

  return (
    <>
      <header>
        <div className='header-left-container'>
          <h4>Dashboard</h4>
        </div>
        <div className='header-right-container'>
          <div className='header-credentials-container'>
            <p className='username'>{user?.username}</p>
            <p className='email'>{user?.email}</p>
          </div>
          <div className='header-short-name-container'>
            <p>{user?.username?.slice(0, 2).toUpperCase()}</p>
          </div>
        </div>
      </header>
    </>
  )
}

export default Header