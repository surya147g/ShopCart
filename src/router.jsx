import { createBrowserRouter } from "react-router-dom";
import Home from "./Pages/Home";
import Products from "./Pages/Products";
import Cart from "./Pages/Cart";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import App from "./App";
import ProtectedRouter from "./Components/ProtectedRouter";
import Payment from "./Pages/Payment";
import Order from "./Pages/OrderSuccessful";

const router = createBrowserRouter([
    {

        path: "/",
        element: <App />,
        children: [

            { path: "", element: <Home /> },
            {
                path: "/products", element:

                    <ProtectedRouter>
                        <Products />
                    </ProtectedRouter>
            },

            { path: "/cart", element: <Cart /> },
            { path: "/login", element: <Login /> },
            { path: "/register", element: <Register /> },
            { path: "/payment", element: <Payment /> },
            { path: "/order", element: <Order /> }
       

            
        ]
        
    }
]);

export default router;