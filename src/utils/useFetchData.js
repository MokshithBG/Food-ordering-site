import { useState, useEffect } from "react";
import { LIST_OF_RESTAURANTS } from "../utils/constants";

export const useFetchData = () => {
    const [listOfRestaurents, setListOfRestaurents] = useState([]);

    useEffect(() => {
    fetchData();
    }, []);

    async function fetchData() {
    const data = await fetch(LIST_OF_RESTAURANTS);
    const vals = await data.json();

    setListOfRestaurents(
        vals.data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants
    );
    }

    return listOfRestaurents;
};

