import {useParams} from "react-router-dom"
import { useEffect,useState } from "react"
import { useCart } from "../context/CartContext"
import { Link } from "react-router-dom"
import { getAccessToken } from "../utils/auth"

function ProductDetails(){

    const{id} =useParams()
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL
    const[product,setProduct] = useState(null)
    const[loading, setLoading] = useState(true) 
    const [error, setError]= useState(null)
    const {addtocart} = useCart()
    

    useEffect(()=>{
        fetch(`${BASEURL}/product/${id}/`)
        .then((response)=>{
            if(!response.ok){
                throw new Error("Failed to fetch the data of product")
            }
            return response.json()
        })
        .then((data)=>{
            setProduct(data)
            setLoading(false)
        })
        .then((error)=>{
            setError(error)
            setLoading(false)
        })
    },[id, BASEURL])


    if(loading){
return <div>loading.....</div>
    }
    if(error){
        return <div>Error</div>
    }
    if(!product){
        return <div>no product found.....</div>
    }

    const handleAddToCart = ()=>{
        if(!localStorage.getItem('access_token')){
            window.location.href = '/login'
            return
        }else{
            addtocart(product.id)
        }
        
    } 

    return(
        <div className="min-h-screen bg-gray-100 flex justify-center items-center py-10">
            <div className="bg-white shadow-lg rounded-xl p-8 max-w-3xl w-full">
                <div className="flex flex-col md:flex-row gap-8">
<img src={`${product.image}`}
 alt={product.name}
 className="w-full md:w-1/2 h-auto object-cover rounded-lg"
 />
 <div className="flex-1">
    <h1 className="text-3xl font-bold text-gray-700 mb-2">
        {product.name}
    </h1>
    <p className="text-gray-200 mb-4">{product.description}</p>
    <p className="text-2xl font-semibold text-green-500 mb-6">{product.price}</p>
    <button onClick={handleAddToCart} className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition">Add to Cart</button>
    <div className="mt-3">
        <Link to='/' className="text-blue-700 hover:underline">
        &larr; Back to Home
        </Link>
        

    </div>
 </div>

                </div>
            </div>
        </div>
    )
}

export default ProductDetails