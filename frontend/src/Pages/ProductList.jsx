import { useEffect,useState } from "react";
import ProductCard from "../Components/ProductCard";

function ProductList(){
    const[product,setProduct] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
 
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL
   
    useEffect(() => {

fetch(`${BASEURL}/product`)
.then((response) => {
    if(!response.ok){
            throw new Error("Network is not working good")
    }
    return response.json()
})
.then((data)=>{
    setProduct(data)
    setLoading(false
    )
})
.catch((error)=>{
setError(error.message)
setLoading(false)
})
},[])

if(loading){
    return <div>Loading.....</div>
}
if(error){
    return <div>Error: {error}</div>
}
return(

    <div className="min-h-screen bg-gray-500">
        <h1 className="text-center font-bold text-2xl text-gray-900 py-6 bg-white shadow-md">Product List</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
            {product.length > 0 ? (product.map((product)=>(
                <ProductCard key={product.id} product={product}/>
            ))
             ): (<p className="text-center text-2xl text-gray-800 col-span-full">no product available</p>)}
            
        </div>

    </div>
)
}
export default ProductList