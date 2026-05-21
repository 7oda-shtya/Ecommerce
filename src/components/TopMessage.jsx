import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClose } from '@fortawesome/free-solid-svg-icons';
import { useDispatch, useSelector } from 'react-redux';
import { setTopMessageOpen } from '../redux/reducers/MessagesSlice';

const TopMessage = () => {
	const dispatch = useDispatch();
	const topMessage = useSelector((state) => state.message.TopMessage);

	if (!topMessage.open) {
		return null;
	}

	return (
		<div className='flex justify-between text-sm bg-green-400 text-gray-800 p-2 items-center'>
			<h1>{topMessage.message}</h1>
			<FontAwesomeIcon className='cursor-pointer' icon={faClose} onClick={() => dispatch(setTopMessageOpen(false))} />
		</div>
	);
};

export default TopMessage;