import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { toggleMessage } from '../redux/reducers/MessagesSlice';

const ToggleMessage = () => {
  const dispatch = useDispatch();
  const toggle = useSelector((state) => (state.message && state.message.ToggleMessage) ? state.message.ToggleMessage : { message: '', open: false });
  const { message, open } = toggle;

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => {
        dispatch(toggleMessage(false));
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [open, dispatch]);

  return (
    <div className={`fixed top-3 ${open ? 'right-3' : '-right-96'} transition-all duration-300 w-fit h-20 bg-green-400 flex items-center justify-center p-4 rounded-md shadow-lg z-[100]`}>
      <p className='text-center text-lg font-bold text-gray-700'>{message}</p>
    </div>
  );
};

export default ToggleMessage;