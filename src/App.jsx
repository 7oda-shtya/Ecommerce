import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Header from './components/Header';
import Home from './pages/Home';
import TopMessage from './components/TopMessage';
import ToggleMessage from './components/ToggleMessage';
import Shop from './pages/Shop';
import Categories from './pages/Categories';
import Search from './pages/Search';
import LikedPage from './pages/LikedPage';
import CartPage from './pages/CartPage';
import Login from './pages/Login';
import Register from './pages/Register';
function App() {
  return (
    <div className="App">
      <Router>
        <TopMessage />
        <ToggleMessage />
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/search" element={<Search />} />
          <Route path="/liked" element={<LikedPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
