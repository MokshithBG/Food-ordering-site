import { RestaurantCard,isVegLabel} from "./RestaurantCard"
import { useState,useEffect } from "react"
import Shimmer from "./Shimmer"
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import { useFetchData } from "../utils/useFetchData";

export const Body = () => {
    const [filteredRestaurant,setFilteredRestaurant] = useState([])
    const [searchText,setSearchText] = useState("")
    const [isTopRated, setIsTopRated] = useState(false);

    const onlineStatus = useOnlineStatus();
    const listOfRestaurents = useFetchData();
    const IsVegRestaurant = isVegLabel(RestaurantCard);

        useEffect(() => {
        setFilteredRestaurant(listOfRestaurents);
    }, [listOfRestaurents]);

    if(onlineStatus === false){
        return(<h1>Looks like you are offline!!! Pls check you'er internet connection.😭😂</h1>)
    }
    if (listOfRestaurents.length === 0) {
    return <Shimmer />;
    }
    return(
        <div className="body">
            <div className="filter flex items-center gap-4 p-4">
                <div className="search flex items-center gap-2">
                    <input type="text" className="border border-black rounded-full p-2 focus:outline-none focus:ring-2 focus:ring-black" value={searchText} onChange={(e)=>{
                        setSearchText(e.target.value)
                    }} onKeyDown={(e) => {
        if (e.key === "Enter") {
            const filteredRestaurant = listOfRestaurents.filter((res) =>
                res?.info?.name.toLowerCase().includes(searchText.toLowerCase())
            );
            setFilteredRestaurant(filteredRestaurant);
        }
    }}>
                        </input>
                            <button onClick={() => {
                const filteredRestaurant = listOfRestaurents.filter((res) =>
                        res?.info?.name.toLowerCase().includes(searchText.toLowerCase()));
                setFilteredRestaurant(filteredRestaurant);
            }}>Search</button>
                </div>
                <button
                    className="border border-black rounded-full px-4 py-2 hover:bg-black hover:text-white transition-colors duration-300"
                    onClick={() => {
                    if (!isTopRated) {
                        let rating = listOfRestaurents.filter(
                        (res) => res?.info?.avgRating > 4.5);
                        setFilteredRestaurant(rating);}
                    else {
                        setFilteredRestaurant(listOfRestaurents);
                        }
                    setIsTopRated(!isTopRated);
                    }}>
                    {isTopRated ? "SHOW ALL RESTAURANTS" : "TOP RATED RESTAURANTS"}
                </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
                { filteredRestaurant.map((restaurant) => (
                    <Link className="card-link" key={restaurant?.info?.id} to= {"/restaurants/"+restaurant?.info?.id} >
                        {restaurant?.info?.veg ?
                        <IsVegRestaurant resList={restaurant}/>:
                        <RestaurantCard resList={restaurant} />}
                        </Link>
                ))}
            </div>
        </div>
    )
}