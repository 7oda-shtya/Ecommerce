import { useDispatch, useSelector } from 'react-redux';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { toggleConfirmPopup } from '../redux/reducers/CartSlice';
import { toggleMessage } from '../redux/reducers/MessagesSlice';
const ConfirmPopup = ({ product }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const isInCart = cartItems.find(item => item.id === product.id);
  return (
    <div>
      <div className='items-center relative p-12 gap-6 rounded-md border-2 w-3/4 mx-auto bg-white'>
        <div className='flex flex-col gap-4'>
          <span className=' text-lg '>Are you sure you want to remove this product from your cart?</span>
          <div className='flex gap-4'>
            <button onClick={() => (dispatch(toggleConfirmPopup(product)) ,dispatch(toggleMessage('Product removed from cart!')))} className='bg-red-500 text-black w-fit px-4 rounded-md hover:bg-red-600'>remove from cart</button>
            <button onClick={() => dispatch(toggleConfirmPopup())} className='bg-green-500 text-black w-fit px-4 rounded-md hover:bg-green-600'>cancel</button>
          </div>
        </div>
        <button onClick={() => dispatch(toggleConfirmPopup())} className='absolute top-2 right-2'>
          <FontAwesomeIcon icon={faXmark} />
        </button>
      </div>
    </div>
  );
};

export default ConfirmPopup;
