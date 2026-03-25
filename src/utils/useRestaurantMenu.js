import { useState,useEffect } from "react";
import { LIST_OF_MENU } from "./constants";

const useRestaurantMenu = (id) =>{

    const [resInfo,setResinfo] = useState(null)

    useEffect(() => {
        fetchMenu();
    }, []);

    const fetchMenu = async () => {
    const res = await fetch(LIST_OF_MENU+id);
    const json = await res.json();
    setResinfo(json.data);
    };
    return resInfo;
    }

    export default useRestaurantMenu;