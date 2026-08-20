import { useEffect, useState } from "react";
function FetchInfo(){

    const[users,setUsers]=useState([]);

    useEffect(() => {

        fetch("https://jsonplaceholder.typicode.com/users")
           .then(response => response.json())
           .then(data => setUsers(data));
    },[]
    );
   
    return (
        <div>
            {
                users.map((u) =>

                <div>
                    <img>{u.image}</img>
                    <h4>{u.name}</h4>
                    <p>{u.email}</p>
                    <p>{u.address.street}</p>
                    <hr />
                </div>    

                )
            }
        </div>
 
    );




}
export default FetchInfo