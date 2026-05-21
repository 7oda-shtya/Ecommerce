import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { useDispatch, useSelector } from 'react-redux';

import { togglePopup } from '../redux/reducers/ProductSlice';
import { toggleCart } from '../redux/reducers/CartSlice';
import { toggleMessage } from '../redux/reducers/MessagesSlice';

const InfoPopup = ({ popup }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const isInCart = cartItems.find(item => item.id === popup.id);
  console.log(popup);
  return (
    <div className='grid grid-cols-12 items-center relative p-12 gap-6 rounded-md border-2 w-3/4 mx-auto bg-white'>
      <div className='col-span-5 border-8 border-gray-200 rounded-md overflow-hidden'>
        <img className='w-full h-full object-cover' src={popup.image} alt={popup.name} />
      </div>
      <div className='col-span-7 flex flex-col'>
        <h2 className='font-bold text-lg'>#{popup.category}</h2>
        <span className='font-bold text-3xl '>{popup.name}</span>
        <p className='text-gray-600'>{popup.description}</p>
        <span className='font-bold text-red-500 text-2xl'>${popup.price.toFixed(2)}</span>
        <button onClick={() => (dispatch(toggleCart(popup)), dispatch(togglePopup(null)), dispatch(toggleMessage('Product added to cart!')))} className={`${isInCart ? 'bg-red-500 hover:bg-red-600' : 'bg-yellow-500 hover:bg-yellow-600'} text-black w-fit px-4 rounded-md`}>
          {isInCart ? 'Remove from Cart' : 'Add to Cart'}
        </button>
      </div>
      <button onClick={() => dispatch(togglePopup(null))} className='absolute top-2 right-2'>
        <FontAwesomeIcon icon={faXmark} />
      </button>
    </div>
  );
};

export default InfoPopup;
