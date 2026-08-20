
import { useState, useContext } from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import { Outlet } from 'react-router-dom'
import { ThemeContext } from './Pages/ThemeProvider'

function App() {
  const { dark } = useContext(ThemeContext);
  const [cartItems, setCartItems] = useState([]);

  function addToCart(product) {
    console.log("Adding", product);
    setCartItems((prevCart) => [...prevCart, product]);
    alert("Product added to cart!");
  }

  function removeFromCart(index) {
    setCartItems((prevCart) => prevCart.filter((_, i) => i !== index));
    setCartItems(updateCart);
    alert("product is removed from cart")
  }

  return (
    <div className={dark ? "dark" : "light"}>
      <Navbar cartCount={cartItems.length} />
      <Outlet context={{ cartItems, addToCart, removeFromCart }} />
    </div>
  );
}

export default App;