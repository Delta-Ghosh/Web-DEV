import './App.css';
import { Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navigation from './customer/components/Navigation/Navigation';
import HomePage from './customer/components/pages/HomePage/HomePage';
import MenPage from './customer/components/pages/MenPage/MenPage';
import MenCategoryPage from './customer/components/pages/MenCategoryPage/MenCategoryPage';
import WomenPage from './customer/components/pages/WomenPage/WomenPage';
import WomenCategoryPage from './customer/components/pages/WomenCategoryPage/WomenCategoryPage';
import CollectionsPage from './customer/components/pages/CollectionsPage/CollectionsPage';
import StudioPage from './customer/components/pages/StudioPage/StudioPage';
import ProductDetailsPage from './customer/components/pages/ProductDetailsPage/ProductDetailsPage';
import CartPage from './customer/components/pages/CartPage/CartPage';

function App() {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('aurora-cart');
    const parsedCart = savedCart ? JSON.parse(savedCart) : [];
  
    return parsedCart.map((item) => ({
      ...item,
      quantity: item.quantity || 1,
    }));
  });

  useEffect(() => {
    localStorage.setItem('aurora-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existingItem = prev.find(
        (item) =>
          item.id === product.id &&
          item.selectedSize === product.selectedSize
      );
  
      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id && item.selectedSize === product.selectedSize
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      }
  
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const increaseQuantity = (id, selectedSize) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.selectedSize === selectedSize
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id, selectedSize) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id && item.selectedSize === selectedSize
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id, selectedSize) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.id === id && item.selectedSize === selectedSize)
      )
    );
  };

  const totalCartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="App">
      <Navigation cartCount={totalCartCount} />

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/men" element={<MenPage />} />
        <Route
          path="/men/:category"
          element={<MenCategoryPage addToCart={addToCart} />}
        />

        <Route path="/women" element={<WomenPage />} />
        <Route
          path="/women/:category"
          element={<WomenCategoryPage addToCart={addToCart} />}
        />

        <Route path="/collections" element={<CollectionsPage />} />
        <Route path="/studio" element={<StudioPage />} />

        <Route
          path="/product/:productId"
          element={<ProductDetailsPage addToCart={addToCart} />}
        />

        <Route
          path="/cart"
          element={
            <CartPage
              cartItems={cartItems}
              increaseQuantity={increaseQuantity}
              decreaseQuantity={decreaseQuantity}
              removeFromCart={removeFromCart}
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;