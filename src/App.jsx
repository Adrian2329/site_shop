import React, { useState } from "react";
import Nav from "./Navigation/Nav";
import Products from "./Products/Products";
import Recommended from "./Recommended/Recommended";
import Sidebar from "./Sidebar/Sidebar";
import "./index.css";
import products from "./db/data";
import Card from "./components/Card";
import AuthForm from "./AuthForm"; 
import Cart from './Cart'; 

function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [query, setQuery] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);
  const [isAuthFormOpen, setIsAuthFormOpen] = useState(false);

  // Обработчики фильтров
  const handleInputChange = (event) => {
    setQuery(event.target.value);
  };

  const handleChange = (event) => {
    setSelectedCategory(event.target.value);
  };

  const handleClick = (category) => {
    setSelectedCategory(category === "all" ? null : category);
  };

  // Функции корзины
  const handleAddToCart = (item) => {
    setCartItems(prev => {
      const exist = prev.find(x => x.id === item.id);
      if (exist) {
        return prev.map(x => x.id === item.id ? { ...x, quantity: x.quantity + 1 } : x);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleIncrease = (item) => {
    setCartItems(prev =>
      prev.map(x => x.id === item.id ? { ...x, quantity: x.quantity + 1 } : x)
    );
  };

  const handleDecrease = (item) => {
    setCartItems(prev => {
      const updatedItems = prev.map(x => x.id === item.id ? { ...x, quantity: x.quantity - 1 } : x);
      const filteredItems = updatedItems.filter(x => x.quantity > 0);
      return filteredItems;
    });
  };

  // Функции вишлиста
  const toggleWishlist = (productId) => {
    setWishlistItems(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  // Фильтрация товаров
  const filteredData = (products, selected, query) => {
    let filteredProducts = products;

    if (query) {
      filteredProducts = filteredProducts.filter(product =>
        product.title.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (selected) {
      filteredProducts = filteredProducts.filter(
        ({ category, color, company, newPrice, title }) =>
          category === selected ||
          color === selected ||
          company === selected ||
          newPrice === selected ||
          title === selected
      );
    }

    return filteredProducts.map(
      ({id, img, title, star, reviews, newPrice, prevPrice}) => (
        <Card
          key={id}
          id={id}
          img={img}
          title={title}
          star={star}
          reviews={reviews}
          newPrice={newPrice}
          prevPrice={prevPrice}
          onAddToCart={handleAddToCart}
          isInWishlist={wishlistItems.includes(id)}
          onToggleWishlist={() => toggleWishlist(id)}
        />
      )
    );
  };

  const result = filteredData(products, selectedCategory, query);

  // Функции модальных окон
  const toggleCartModal = () => {
    setIsCartModalOpen(!isCartModalOpen);
  };

  const toggleAuthForm = () => {
    setIsAuthFormOpen(!isAuthFormOpen);
  };

  return (
    <div className="main-page">
      <Nav
        query={query}
        handleInputChange={handleInputChange}
        cartItems={cartItems}
        wishlistItems={wishlistItems}
        toggleCartModal={toggleCartModal}
        toggleAuthForm={toggleAuthForm}
      />
      <Sidebar handleChange={handleChange} />
      <Recommended handleClick={handleClick} />
      <Products result={result} />

      {/* Модальные окна */}
      {isCartModalOpen && (
        <Cart
          cartItems={cartItems}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
          onClose={toggleCartModal}
        />
      )}
      {isAuthFormOpen && <AuthForm onClose={toggleAuthForm} />}
    </div>
  );
}

export default App;