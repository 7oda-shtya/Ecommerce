import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleConfirmPopup } from '../redux/reducers/CartSlice';

const CartPage = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className='container mx-auto px-4 py-6'>
      <h1 className='text-3xl font-bold text-center mb-6'>Your Cart</h1>
      {items.length === 0 ? (
        <p className='text-center text-gray-500'>Your cart is empty.</p>
      ) : (
        <div className='grid grid-cols-1 gap-4'>
          {items.map((item) => (
            <div key={item.id} className='border border-gray-200 rounded-md p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'>
              <div className='flex items-center gap-3'>
                <img src={item.image} alt={item.name} className='w-16 h-16 object-cover rounded-md' />
                <div>
                  <h3 className='text-xl font-semibold'>{item.name}</h3>
                  <p className='text-gray-500'>${item.price.toFixed(2)}</p>
                </div>
              </div>
              <button
                onClick={() => dispatch(toggleConfirmPopup(item))}
                className='bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md w-full sm:w-auto'
              >
                Remove
              </button>
            </div>
          ))}
          <div className='bg-gray-100 rounded-md p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2'>
            <h2 className='text-2xl font-bold'>Total</h2>
            <p className='text-2xl text-red-500 font-bold'>${total.toFixed(2)}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
