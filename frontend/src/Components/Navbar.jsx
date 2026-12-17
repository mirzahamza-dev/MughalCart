import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { FaShoppingCart } from "react-icons/fa";
import { clearTokens, getAccessToken } from '../utils/auth'

function Navbar() {

  const { cartitem } = useCart();
  const navigate = useNavigate();
  const cartCount = cartitem.reduce((total, item) => total + item.quantity, 0)
  const isLoggedIn = !!getAccessToken();

  const handleLogout = () => {
    clearTokens()
    navigate('/login')
  }

  return (
    <nav className='bg-gray-200 shadow-md px-5 py-5 flex justify-between items-center'>
      <Link to="/" className='text-2xl font-bold text-gray-500'>
        MughalCart
      </Link>

      <div className='flex items-center gap-7'>

        {/* {login, signup, logout} */}
        {!isLoggedIn ? (
          <>
            <Link to='/login' className='text-gray-800 hover:text-gray-600 font-bold'>
              Login
            </Link>
            <Link to='/login' className='text-gray-800 hover:text-gray-600 font-bold'>
              Sign Up
            </Link>
          </>) : (
          <button onClick={handleLogout} className='text-gray-800 hover:text-gray-800 font-medium '>
            Logout
          </button>
        )
        }

      </div>

      <Link to='/cart' className='relative text-gray-500 hover:text-gray-700'>

        <FaShoppingCart className='text-2xl' />
        {cartCount > 0 && (
          <span className='absolute -top-2 -right-3 bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center'>{cartCount}</span>
        )}
      </Link>
    </nav>
  )

}

export default Navbar