import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faCartShopping } from '@fortawesome/free-solid-svg-icons';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div className='flex flex-wrap gap-3 justify-between items-center py-2 px-4 bg-black text-sm sm:text-[15px] text-white'>
      <div className='flex gap-4 cursor-pointer order-2 sm:order-1'>
        <FontAwesomeIcon onClick={() => (navigate("/liked"))} icon={faHeart} />
        <FontAwesomeIcon onClick={() => (navigate("/cart"))} icon={faCartShopping} />
      </div>

      <div className='flex flex-wrap justify-center gap-x-4 gap-y-1 order-1 sm:order-2 w-full sm:w-auto'>
				<Link to="/">Home</Link>
				<Link to="/shop">Shop</Link>
				<Link to="/categories">Categories</Link>
				<Link to="/login">Login</Link>
				<Link to="/register">Register</Link>
			</div>

      <div className='hidden sm:block order-3' />
    </div>
  );
};

export default Navbar;
