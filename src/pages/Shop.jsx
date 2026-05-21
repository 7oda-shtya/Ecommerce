import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';
import { toggleCategory } from '../redux/reducers/ProductSlice';

const Shop = () => {
  const categories = useSelector(state => state.product.Categories);
  const products = useSelector(state => state.product.products);
  const shownCategory = useSelector(state => state.product.shownCategory);
  const dispatch = useDispatch();
  return (
    <div className='grid grid-cols-1 lg:grid-cols-12 gap-4 p-3'>
      <div className='lg:col-span-3 flex flex-col border-2 border-gray-200 rounded-md'>
        <h1 className='text-3xl font-bold text-center my-4 bg-gray-300 '>All Categories</h1>
				<div className='text-gray-400 flex flex-wrap lg:flex-col items-start gap-2 p-4 '>
					<button onClick={() => dispatch(toggleCategory('All'))} className='hover:text-gray-600 transition-all duration-200 text-lg'>
              # All
            </button>
          {categories.map(category => (
            <button key={category} onClick={() => dispatch(toggleCategory(category))} className='hover:text-gray-600 transition-all duration-200 text-lg'>
              # {category}
            </button>
          ))}
        </div>
      </div>
			<div className='lg:col-span-9'>
				<div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 my-4'>
          {products.map(product => (
						(product.category === shownCategory || shownCategory === 'All') && (
              <ProductCard key={product.id} product={product} />
            )
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;
