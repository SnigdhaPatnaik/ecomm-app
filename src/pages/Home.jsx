// 5. Virtualized Product List (Huge Performance Boost)
import { List } from "react-window";
import ProductCard from "../components/ProductCard";
import { useQuery } from "react-query";
import { fetchProducts } from "../data/api";

const Home = () => {
    const { data: products = [] ,isLoading, error} = useQuery("products", fetchProducts);

    return(
        <List 
        height={600}
        rowCount={products.length}
        width={window.innerWidth}
        rowHeight={250}
        >
        {
            ({index, style})=>(
                <div style={style}>
                    <ProductCard product={products[index]}/>
                </div>
            )
        }
        </List>
    );
};
export default Home;
// only renders visible items
// perfect for large product catalogs
