import ProductList from "./Pages/ProductList";
import { CartProvider } from "./context/CartContext";
import {BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import ProductDetails from "./Pages/ProductDetails";
import Navbar from "./Components/Navbar";
import CartPage from "./Pages/CartPage";
import Checkoutpage from "./Pages/CheckOutPage";
import PrivateRoute from "./Components/PrivateRouter";
import Login from "./Pages/Login";
import Signup from "./Pages/SignUp";

function App(){
  return(
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element={<ProductList/>}/>
        <Route path="/product/:id" element={<ProductDetails/>}/>
        <Route path="/cart" element={<CartPage/>}/>
        <Route element={<PrivateRoute/>}>
        <Route path="/checkout" element={<Checkoutpage/>}/>
        </Route>
        <Route path="/Login" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>} />
      </Routes>
    </Router>
  )
}

export default App