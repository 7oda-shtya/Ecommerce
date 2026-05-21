import HomeSlider from '../components/HomeSlider';
import ProductCard from '../components/ProductCard';
import { useSelector } from 'react-redux';

const Home = () => {
  const products = useSelector(state => state.product.products);

  return (
    <div className='relative'>
      <HomeSlider />
      <div className='container mx-auto my-8 px-4 text-black'>
        <div className='bg-gray-200 text-lg rounded-sm flex flex-col sm:flex-row justify-between items-start sm:items-center py-2 px-3 gap-2'>
          <h1 className='font-bold'>Trending Products</h1>
          <div className='flex flex-wrap gap-3 text-base sm:text-lg'>
            <button>New</button>
            <button>Featured</button>
            <button>On Sale</button>
            <button>Top Rated</button>
          </div>
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 my-4'>
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
        
        
    </div>
  );
};

export default Home;
