import useRestaurantMenu from "../utils/useRestaurantMenu";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addItems } from "../utils/cartSlice.js";
import RestaurantMenuCategories from "./RestaurantMenuCategories.js";
const RestaurantMenu = () => {
    const {id} = useParams();

    const resInfo = useRestaurantMenu(id);

    if (resInfo===null) return <Shimmer />;

    const { name, cuisines} = resInfo?.cards[2]?.card?.card?.info || {};

    const menuCategories = resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards || [];

    const dispatch = useDispatch()
    const handelAddItems = (item) =>{
        dispatch(addItems(item))
    }

    return (
    <div className="menu">
        <h1 className="font-bold text-center text-3xl">{name+" :"}</h1>
        <p className="font-bold text-center text-xl">
        {cuisines?.join(", ")}
        </p>
            {<RestaurantMenuCategories menuCategories={menuCategories} handelAddItems={handelAddItems}></RestaurantMenuCategories>}
    </div>
    );
};

export default RestaurantMenu;

