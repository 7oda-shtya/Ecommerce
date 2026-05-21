import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faEye } from '@fortawesome/free-solid-svg-icons';
import { useDispatch, useSelector } from 'react-redux';
import { togglePopup } from '../redux/reducers/ProductSlice';
import { toggleCart } from '../redux/reducers/CartSlice';
import ConfirmPopup from './ConfirmPopup';
import InfoPopup from '../components/InfoPopup';
import { toggleMessage } from '../redux/reducers/MessagesSlice';
import { toggleLike } from '../redux/reducers/ProductSlice';
const ProductCard = ({ product }) => {
  const popup = useSelector(state => state.product.selectedInfoProduct);

  const confirmPopup = useSelector(state => state.cart.confirmPopup);
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const isInCart = cartItems.find(item => item.id === product.id);
  return (
    <div className=' border-2 group border-gray-200 flex flex-col justify-between items-center w-auto p-2 rounded-md overflow-hidden relative'>
      <img className='w-1/2 m-4' src={product.image} alt={product.name} />
      <div className='flex flex-col items-center'>
        <h3 className='font-bold text-lg'>{product.name}</h3>
        <p className='font-bold text-sm text-red-400'>${product.price.toFixed(2)}</p>
        <button 
          className={`${isInCart ? 'bg-red-500 hover:bg-red-600' : 'bg-yellow-500 hover:bg-yellow-600'} text-black py-1 px-3 rounded-md text-sm transition-all duration-200`} 
          onClick={() => (dispatch(toggleCart(product)),isInCart? "": dispatch(toggleMessage('Product added to cart!')))}>
          {isInCart ? 'Remove from Cart' : 'Add to Cart'}
        </button>
      </div>
      <div className='absolute transition-all duration-300 -right-12 flex flex-col top-2 group-hover:right-2 text-gray-400'>
        <button onClick={() => (dispatch(toggleLike(product.id)) ,  dispatch(toggleMessage(product.liked ? 'Product disliked!' : 'Product liked!')))} className={`transition-all duration-200 ${product.liked ? 'text-red-500 hover:text-red-700' : 'hover:text-gray-600'}`}>
          <FontAwesomeIcon icon={faHeart} />
        </button>
        <button onClick={() => dispatch(togglePopup(product))} className='transition-all duration-200 hover:text-gray-600'>
          <FontAwesomeIcon icon={faEye} />
        </button>
      </div>
      {confirmPopup === product.id && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50'>
          <ConfirmPopup product={product} />
        </div>
      )}
      {popup && (
        <div className='fixed inset-0 z-40 flex items-center justify-center bg-black bg-opacity-10'>
          <InfoPopup popup={popup} />
        </div>
      )}
    </div>
  );
};

export default ProductCard;
