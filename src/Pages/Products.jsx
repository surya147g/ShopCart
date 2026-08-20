// import { useEffect, useState } from "react";
// import ProductCard from "../Components/ProductCard";

// function Products() {
//     const [products, setProducts] = useState([]);

//     const { addToCart } = useOutletContext();

//     useEffect(() => {
//         fetch("https://fakestoreapi.com/products")
//             .then((response) => response.json())
//             .then((data) => setProducts(data));
//     }, []);

//     return (
//         <div>
//             <h2 className="text-center text-danger">My Products</h2>
//             <div className="container mt-5">

//                 <div className="row">

//                     {products.map((p) => (
//                         <ProductCard key={p.id}
//                             product={p} onAddToCart={addToCart}

//                         // title={pro.title}
//                         // image={pro.image}
//                         // price={pro.price}
//                         />
//                     ))}
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default Products;

import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import ProductCard from "../Components/ProductCard";

function Products() {
  const [products, setProducts] = useState([]);
  
  // Accessing addToCart passed down via <Outlet context={{ ... }} /> in App.jsx
  const { addToCart } = useOutletContext();

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error("Error fetching products:", error));
  }, []);

  return (
    <div>
      <h2 className="text-center text-danger">My Products</h2>
      <div className="container mt-5">
        <div className="row">
          {products.map((p) => (
            <ProductCard 
              key={p.id} 
              product={p} 
              onAddToCart={addToCart} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Products;