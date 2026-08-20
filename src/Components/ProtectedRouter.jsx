import { Navigate } from "react-router-dom";

// children = products

function ProtectedRouter({children}){

    const isLoggedIn=localStorage.getItem("isLoggedIn") === "true";

    //(condition) ? 'true' : 'false';
    return isLoggedIn ? children :<Navigate to="/login"/>

}
export default ProtectedRouter;