import { LOGO_URL } from "../utils/constants";
import { useState } from "react";
import {Link} from "react-router-dom"
import useOnlineStatus from "../utils/useOnlineStatus";
import { useSelector } from "react-redux";


export const Header = () =>{
    const [btnName,setbtnName] = useState("login")
    const onlineStatus = useOnlineStatus();
    const cartItems = useSelector((store)=> store.cart.items)
    return(
        <div className="nav-bar">
            <div className="logo">
                <img src={LOGO_URL} alt="logo" />
            </div>
            <div className={`nav-items ${!onlineStatus ? "offline" : ""}font-bold text-xl`} >
                <ul>
                    <li>Status: {onlineStatus ? "🟢 Online" : "🔴 Offline"}</li>
                    <li className="hover:underline font-bold text-xl"><Link to="/">Home</Link></li>
                    <li className="hover:underline font-bold text-xl"><Link to="/About">About</Link></li>
                    <li className="hover:underline font-bold text-xl"><Link to="/Contact">Contact Us</Link></li>
                    <li className="hover:underline font-bold text-xl"><Link to="/Cart">Cart-({cartItems.length} items)</Link></li>
                    <button
                    className="Login font-bold text-xl"
                    onClick={()=>{
                        btnName=="login"? setbtnName("logout") : setbtnName("login")
                    }}
                    >{btnName}</button>
                </ul>
            </div>
        </div>
    )
}
