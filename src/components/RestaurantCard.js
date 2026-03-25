import { CDN_URL } from "../utils/constants.js";

export const RestaurantCard = (props) =>{

    const {resList} = props;

    const {
        cloudinaryImageId,
        name,
        cuisines,
        avgRating,
        locality,
        id,
    } = resList?.info;

    var resImage = CDN_URL+cloudinaryImageId;

    if(id === '456789'){
        resImage = CDN_URL+"yjymo9nhyn7rhvafsrd3"
    }

    return(
            <div className="res-card">
            <img  src={resImage}/>
                <h3 className="font-bold text-xl">{name} :</h3>
                <h4>{cuisines?.join(", ")}</h4>
                <h4>{avgRating} stars</h4>
                <h4>Locality:{locality}</h4>
        </div>
        )
}

export const isVegLabel = (RestaurantCard) => {
        return(props)=>{
            return(
                <div>
                    <label className="absolute m-2 p-2 bg-black text-white rounded-lg">Pure Veg</label>
                    <RestaurantCard {...props}/>
                </div>
            )
        }
    }