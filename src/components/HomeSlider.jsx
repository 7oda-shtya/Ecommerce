import { Swiper, SwiperSlide } from 'swiper/react';
import ProductSlide from './ProductSlide';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { EffectFade, Navigation, Pagination, Autoplay } from 'swiper/modules';
import { useSelector } from 'react-redux';

const HomeSlider = () => {
  const products = useSelector((state) => state.product.products || []);
  const slides = products.slice(0, 4);
  const discounts = [20, 30, 25, 35];

  return (
    <div>
      <Swiper
        spaceBetween={12}
        effect={'fade'}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        navigation={true}
        pagination={{
          clickable: true,
        }}
        breakpoints={{
          320: { spaceBetween: 8 },
          768: { spaceBetween: 12 },
          1024: { spaceBetween: 20 },
        }}
        modules={[EffectFade, Navigation, Pagination, Autoplay]}
        className="mySwiper"
      >
        {slides.length > 0 ? (
          slides.map((product, idx) => (
            <SwiperSlide key={product.id}>
              <ProductSlide
                color={product.category}
                Name={product.name}
                discount={discounts[idx] || 20}
                image={product.image}
              />
            </SwiperSlide>
          ))
        ) : (
          // fallback slides when no products
          [
            { id: 's1', name: 'Summer Dress', category: 'Red' },
            { id: 's2', name: 'Winter Jacket', category: 'Blue' },
            { id: 's3', name: 'Spring Skirt', category: 'Green' },
            { id: 's4', name: 'Autumn Boots', category: 'Yellow' },
          ].map((s, i) => (
            <SwiperSlide key={s.id}>
              <ProductSlide color={s.category} Name={s.name} discount={discounts[i]} />
            </SwiperSlide>
          ))
        )}
      </Swiper>
    </div>
  );
};

export default HomeSlider;