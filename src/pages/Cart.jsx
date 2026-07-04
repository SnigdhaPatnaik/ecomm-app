import { useContext, useMemo } from "react";
import { CartContext } from "../context/CartContext";
// Memoized total Calculations
// Efficient rendering
const Cart = () => {
    const { cart, removeFromCart } = useContext(CartContext);

    const total = useMemo(
        () => cart.reduce((sum , item)=> sum + item.price,0),
        [cart]
    );
    return(
        <div>
            <h2>Your Cart</h2>
            <h3>Total: ${total}</h3>
            {
                cart.length === 0 && <p>No items in cart</p>
            }
            {
                cart.map((item) => (
                    <div key={item.id}>
                        <h3>{item.title}</h3>
                        <p>${item.price}</p>
                        <button onClick={() => removeFromCart(item.id)}>Remove</button>
                    </div>
                ))
            }
        </div>
    )
}
export default Cart;