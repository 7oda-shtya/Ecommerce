import React from 'react';
import slideBg from '../images/slideBg.webp';
import appleWatch from '../images/appleWatch.png';

const ProductSlide = ({ color, Name, discount, image }) => {
  const productImg = image || appleWatch;
  return (
		<div className='relative flex w-full items-center justify-center min-h-[220px] sm:min-h-[280px]'>
			<img className='object-cover w-full min-h-[220px] sm:min-h-[280px]' src={slideBg} alt='Slide background' />
			<div className='absolute w-full flex justify-around mx-44 sm:px-10 items-center text-white'>
				<div className='flex flex-col gap-1 sm:gap-2 max-w-[60%]'>
					<span className='text-red-500 text-sm sm:text-base'>{color}</span>
					<span className='text-lg sm:text-3xl font-bold leading-tight'>{Name}</span>
					<span className='text-sm sm:text-base'>{discount}% off at your first order</span>
					<button className='bg-red-600 text-black w-fit px-3 py-1 rounded-md hover:bg-red-700'>Shop now</button>
				</div>
				<img className='w-28 sm:w-52 lg:w-60' src={productImg} alt={Name} />
			</div>
		</div>
	);
};

export default ProductSlide;
