// 7. Product Details Page ( Memoized + Cached API )
import { useParams } from "react-router-dom";
import { useQuery} from 'react-query';
import { fetchProductsById } from "../data/api";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const ProductDetails = () => {
    const { id } = useParams();
    const { addToCart } = useContext(CartContext);

    // const { data: product } = useQuery([ "product", id], () => 
    //     fetchProductsById(id)
    // );
    const { data: product } = useQuery({
        queryKey: ["product", id],
        queryFn: () => fetchProductsById(id),
        staleTime: 1000 * 60, // 1 minute cache
        enabled: !!id // only run if id exists
    });

    if(!product) return <p>Loading....</p>;

    return (
        <div>
            <img loading="lazy" src={product.image} alt="" width="300" />
            <h2>{product.title}</h2>
            <p>${product.price}</p>
            <button onClick={()=> addToCart(product)}>Add to Cart</button>
        </div>
    );
};
export default ProductDetails;
// React Query caches product data
// Avoids repeated API calls
