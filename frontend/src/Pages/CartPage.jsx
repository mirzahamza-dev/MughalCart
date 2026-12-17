import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { FaTrash } from "react-icons/fa";
function CartPage() {

    const { removefromcart,total, updateQuantity, cartitem } = useCart()
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL

 return (
    <div className="pt-20 min-h-screen bg-gray-400 p-8">
       <h1 className="text-3xl text-center font-bold mb-6" >Shopping Cart</h1>

         {
         cartitem.length === 0 ? (
        <p className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md"> Your Cart is Empty.</p>) : (
        <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
       {
        cartitem.map((item) => (

        <div key={item.id} className="flex items-center justify-between mb-4">

         <img src={`${BASEURL}${item.product_image}`} alt={item.product_name} className="w-20 h-20 object-cover rounded" />
         <h2 className="text-lg font-semibold">{item.product_name}</h2>
         <div>
         <p className="text-gray-600">
         ${item.product_price}
        </p>
       </div>
       <div className="flex items-center gap-3 ">
        <button className="bg-gray-300 hover:bg-gray-400 cursor-pointer px-3 py-1 rounded-md" onClick={() => {
           if (item.quantity <= 1) {
               removefromcart(item.id)
              } else {
                updateQuantity(item.id, item.quantity - 1)
              }
                }
             }>-</button>
             <span>{item.quantity}</span>
        <button className="bg-gray-300 cursor-pointer px-3 hover:bg-gray-400 py-1 rounded-md" onClick={() =>
       updateQuantity(item.id, item.quantity + 1)
    }>+</button>
    </div>
  <button className="text-red-500 cursor-pointer" onClick={() => removefromcart(item.id)}
 > <FaTrash className="tex-xl hover:text-red-700" /></button>
   </div>
    ))}
  <div className="border-t pt-4 mt-4 flex justify-between items-center">
  <h2 className="text-xl font-bold">Total:</h2>
   <p className="text-xl font-semibold">${total.toFixed(2)}</p>
   <Link to="/checkout" className="bg-blue-500 py-3 px-2 rounded-md text-white hover:bg-blue-600 transition duration-300"> Proccesd to Checkout</Link>
  </div>
 </div>
   )
  }

        </div>
    )

}

export default CartPage