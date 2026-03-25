    import { CDN_URL } from "../utils/constants";

const RestaurantMenuCategories = ({ menuCategories, items, handelAddItems }) => {

    const data =
        items ||
        menuCategories
            ?.map(c => c.card?.card?.itemCards)
            .filter(Boolean)
            .flat();

    return (
        <ul className="w-[800px] border-t-4 border-black mx-auto">
            {data?.map((item) => (
                <div
                    key={item.card.info.id}
                    className="flex items-center gap-4 p-3 hover:border-b hover:border-solid hover:cursor-pointer justify-between"
                >
                    <li>
                        <img
                            src={CDN_URL + item.card.info.imageId}
                            className="w-21 h-20"
                        />
                    </li>

                    <li>
                        {item.card.info.name} - ₹{item.card.info.price / 100}
                    </li>

                    {handelAddItems && (
                        <li>
                            <button
                                className="bg-black w-20 text-white hover:border-solid hover:border-[2px] hover:cursor-pointer border-black"
                                onClick={() => handelAddItems(item)}
                            >
                                Add+
                            </button>
                        </li>
                    )}
                </div>
            ))}
        </ul>
    );
};

export default RestaurantMenuCategories;

