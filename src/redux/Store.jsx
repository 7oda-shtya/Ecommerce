import { configureStore } from '@reduxjs/toolkit';
import productReducer from './reducers/ProductSlice';
import cartReducer from './reducers/CartSlice';
import messagesReducer from './reducers/MessagesSlice';
import searchReducer from './reducers/SearchSlice';
import authReducer from './reducers/AuthSlice';

const LOCAL_STORAGE_KEY = 'ecommerce_state';

const loadState = () => {
  if (typeof window === 'undefined') {
    return undefined;
  }

  try {
    const serializedState = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!serializedState) {
      return undefined;
    }

    return JSON.parse(serializedState);
  } catch (error) {
    return undefined;
  }
};

const saveState = (state) => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    const stateToPersist = {
      cart: state.cart,
      product: {
        products: state.product.products,
        shownCategory: state.product.shownCategory,
      },
      // persist the whole message slice so ToggleMessage isn't dropped
      message: state.message,
      search: state.search,
      auth: state.auth,
    };

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stateToPersist));
  } catch (error) {
    // Ignore storage write errors (quota/private mode).
  }
};

const preloadedState = loadState();

const Store = configureStore({
  reducer: {
    product: productReducer,
    cart : cartReducer,
    message : messagesReducer,
    search : searchReducer,
    auth: authReducer,
  },
  preloadedState,
});

Store.subscribe(() => {
  saveState(Store.getState());
});

export default Store;
