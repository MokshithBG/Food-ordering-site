import React from 'react';
import ReactDOM from 'react-dom/client';
import { Body } from './components/Body';
import { Header } from "./components/Header";
import About from './components/About';
import Contact from './components/Contact';
import Error from './components/Error';
import RestaurantMenu from './components/RestaurantMenu';
import Cart from './components/Cart';
import { createBrowserRouter,RouterProvider,Outlet } from 'react-router-dom';
import { Provider } from 'react-redux';
import appStore from './utils/appStore';


const AppLayout = () =>
{
    return(
        <Provider store={appStore}>
        <div>
            <Header/>
            <Outlet/>
        </div>
        </Provider>
    )
}

const appRouter = createBrowserRouter([{
path : "/",
element : <AppLayout></AppLayout>,
children : [{
    path : "/",
    element : <Body></Body>
}
    ,{
path : "/About",
element : <About></About>
},
{
path : "/Contact",
element : <Contact></Contact>
},
{
path : "/Cart",
element : <Cart></Cart>
}
,
{
path : "/restaurants/:id",
element : <RestaurantMenu></RestaurantMenu>
}
],
errorElement : <Error></Error>
}
])

let root = ReactDOM.createRoot(document.getElementById("root"))

root.render(<RouterProvider router={appRouter}/>)
