import { useState,useEffect } from "react";
import { authFetch } from "../utils/auth";
import {useNavigate} from 'react-router-dom'
import {useCart} from '../context/CartContext'


function Checkoutpage(){
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;
    const navigate = useNavigate()
    const {clearcart} = useCart()

    const handleChange=(e)=>{
        setForm({
            ...form,
            [e.target.name]:e.target.value
        })
    }
    const handleSubmit=async (e)=>{
        e.preventDefault();
        setLoading(true)
        setMessage("")
        try {
            const res = await authFetch(`${BASEURL}/orders/create`,{
                method:"POST",
                headers:{
                    "Content-type":"application/json",
                },
                body:JSON.stringify(form)
            })
            const data = await res.json();
            if(res.ok){
                setMessage("Order placed successfully")
                fetch(`${BASEURL}/cart/`)
                clearcart()
                setTimeout(()=>{
                    navigate('/')
                },3000)
            } else{
                setMessage(data.error || "Failed to place order. please try again.")
            }
        } catch (error) {
            setMessage("An error occurred. Please try again")
        }
    }
    
    const [form,setForm] = useState({
        name:"",
        address:"",
        phone:"",
        payment_method:"COD",
    });
    const [loading,setLoading] = useState(false)
    const [message,setMessage] = useState(null)

    return(
        <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
                <h1 className="text-3xl font-bold text-center mb-6">Checkout</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input type="text"
                    name="name"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg p-2"
                    />
                    <textarea
                    name="address"
                    placeholder="Enter your full address"
                    value={form.value}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg p-2 "
                    />
                    <input type="tel"
                    name="phone"
                    placeholder="Enter Your phone number"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg p-2"
                    />
                    <select
                     name="payment_method"
                    value={form.payment_method}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-2"
                    >
                        <option value="COD">Cash on Delovery</option>
                        <option value="CreditCard">online payment</option>
                        <option value="PayPak">PayPak</option>
                    </select>
                    <button
                    type="submit"
                    disabled = {loading}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-500 transition duration-100"
                    >
{
    loading ? "Processing...": "Place Order"
}
                    </button>
                    {
                    message &&(
                        <p className="text-center text-green-500 font-semibold mt-4">{message}</p>
                    )
                    }


                </form>

            </div>

        </div>
    )

}

export default Checkoutpage