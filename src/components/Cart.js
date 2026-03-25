import { useSelector } from "react-redux";
import RestaurantMenuCategories from "./RestaurantMenuCategories";
import { useDispatch } from "react-redux";
import { clearCart } from "../utils/cartSlice";

const Cart=()=>{
    const cartItems = useSelector((store)=>store.cart.items)
    const dispatch = useDispatch();

    const handleClearCart = ()=>{
        dispatch(clearCart());
    }
    return(
        <div className="text-center m-4 p-4">
            <h1 className="font-bold text-2xl">Cart Items</h1>
            <div>
                <button className="bg-black text-white m-2 p-2 rounded-2xl" onClick={handleClearCart}>Clear Cart</button>
                <RestaurantMenuCategories items={cartItems}/>
                {cartItems.length===0 && <h1 className="font-bold text-2xl">Add some items to the cart</h1>}
            </div>
        </div>
    )
}

export default Cart;