import {Link} from 'react-router-dom'

function ProductCard({product}){
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL

    return(
        <Link to={`/product/${product.id}`}>
        <div className="bg-white rounded-xl shadow-md hover:shadow-2xl hover:scale-[1.02] transition-transform p-4 cursor-pointer"> 
<img src={`${BASEURL}${product.image}`} alt={product.name} className="w-full h-56 object-cover rounded-md mb-4" />
<h2 className="text-lg font-semibold text-gray-800 truncate" >{product.name}</h2>
<p className="text-gray-500 mt-2 font-medium">{product.price }</p>
</div>
        </Link>
        
)
}

export default ProductCard