import React from 'react';
import { useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';

const LikedPage = () => {
  const likedProducts = useSelector((state) => state.product.products.filter((product) => product.liked));

  return (
    <div className='container mx-auto px-4 py-6'>
      <h1 className='text-3xl font-bold text-center mb-6'>Liked Products</h1>
      {likedProducts.length > 0 ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>
          {likedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className='text-center text-gray-500'>No liked products yet.</p>
      )}
    </div>
  );
};

export default LikedPage;
