import { createSlice } from '@reduxjs/toolkit';

const initialProduct = [
  {
    id: 1,
    name: 'apple watch',
    price: 100,
    category: 'Watches',
    description: 'This is a description of apple watch.',
    image: 'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/apple-watch-series-9.png',
    liked: true,
    likedAt: new Date().toISOString(),
  },
  {
    id: 2,
    name: 'camera',
    price: 200,
    category: 'electronics',
    description: 'This is a description of camera.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRExEtIpdxQ4vvk5iZdcejgcXsiPs599UBWrg&s',
    liked: true,
    likedAt: new Date().toISOString(),
  },
  {
    id: 3,
    name: 'headphone',
    price: 300,
    category: 'headphones',
    description: 'This is a description of headphone.',
    image: 'https://m.media-amazon.com/images/I/31Jcwn40fyL._AC_SR290,290_.jpg',
    liked: true,
    likedAt: new Date().toISOString(),
  },
  {
    id: 4,
    name: 'speaker',
    price: 400,
    category: 'speakers',
    description: 'This is a description of speaker.',
    image: 'https://d287ku8w5owj51.cloudfront.net/images/products/large/pdt_24237.png?format=jpg&quality=80&height=1000',
    liked: true,
    likedAt: new Date().toISOString(),
  },
  {
    id: 5,
    name: 'Tv',
    price: 400,
    category: 'Tvs',
    description: 'This is a description of Tv.',
    image: 'https://images.philips.com/is/image/philipsconsumer/80257a9b6b9d4ece8eccb15100245b19?wid=700&hei=700&$pnglarge$',
    liked: true,
    likedAt: new Date().toISOString(),
  },
];

const categories = [...new Set(initialProduct.map(product => product.category))];
const productSlice = createSlice({
  name: 'product',
  initialState: {
    products: initialProduct,
    Categories: categories,
    selectedInfoProduct: null,
    shownCategory: 'All',
  },
  reducers: {
    togglePopup: (state, action) => {
      state.selectedInfoProduct = action.payload;
    },
    toggleLike: (state, action) => {
      const product = state.products.find(p => p.id === action.payload);
      if (product) {
        product.liked = !product.liked;
        if (product.liked) {
          product.likedAt = new Date().toISOString();
        } else {
          product.likedAt = null;
        }
      }
    },
    toggleCategory: (state, action) => {
      state.shownCategory = action.payload;
    },
  },
});
export const { togglePopup, toggleLike, toggleCategory } = productSlice.actions;
export default productSlice.reducer;
