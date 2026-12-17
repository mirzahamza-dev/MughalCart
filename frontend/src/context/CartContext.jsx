import { useContext,createContext,useState, useEffect } from "react";
import {authFetch,getAccessToken} from "../utils/auth"

const CartContext = createContext()

export function CartProvider({children}){
    const [cartitem, setCartItem] = useState([])
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL
    const [total,setTotal] = useState(0)

    // fetch form backend
    const fetchCart = async ()=>{
        try{
            const res = await authFetch(`${BASEURL}/cart/`)
            const data = await res.json()
            setCartItem(data.items || [])
            setTotal(data.total || 0)
        }catch(error){
            console.error("fetching is feilds")
        }
    }

    useEffect(()=>{
        fetchCart()
    },[])

     // addtocart

const addtocart= async (productID)=>{
try{
 const res = await authFetch(`${BASEURL}/cart/add/`,{
    method:"POST",
    headers:{
        "Content-Type":"application/json",
    },
    body:JSON.stringify({product_id:productID})
})
const data = await res.json();
fetchCart()
return data
}
catch(error){
console.error("error adding to cart:",error)
}
}

            // delete_item

const removefromcart= async(itemID)=>{
    try {
        await authFetch(`${BASEURL}/cart/remove/`,{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
            },
            body:JSON.stringify({item_id:itemID})
        })
        fetchCart()
    } catch (error) {
        console.error("Error removing from cart:", error)
    }
            }

            // updatequantity

        const updateQuantity=async(itemID,quantity) =>{
            if (quantity<1) {
                await removefromcart(itemID)
                return
            }
                try {
                    await authFetch(`${BASEURL}/cart/update/`,{
        method:"POST",
        headers:{
        "Content-Type":"application/json"
        },
        body:JSON.stringify({item_id:itemID,quantity})
                    })
                    fetchCart()
                } 
                catch (error) {
                    console.error("Error to update quantity")
                }
        }

const clearcart = ()=>{
    setCartItem([])
    setTotal(0)
}

return(
    <CartContext.Provider value={{addtocart,total,clearcart,removefromcart, updateQuantity,cartitem}}>
        {children}
    </CartContext.Provider>
)

}
export const useCart =()=>useContext(CartContext)
