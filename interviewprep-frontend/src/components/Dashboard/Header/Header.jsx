import './Header.css'

function Header() {
  return (
    <>
      <header>
        <div className='header-left-container'>
          <h4>Dashboard</h4>
        </div>
        <div className='header-right-container'>
          <div className='header-credentials-container'>
            <p className='username'>Hassan Raza</p>
            <p className='email'>hassan.raza.developer9@gmail.com</p>
          </div>
          <div className='header-short-name-container'>
            <p>HR</p>
          </div>
        </div>
      </header>
    </>
  )
}

export default Header