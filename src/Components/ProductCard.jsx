import "./ProductCard.css";

function Productcard({ product, onAddToCart }) {
    return (
        <div className="col-lg-3 col-md-4 col-sm-6 mb-4">

            <div className="card product-card h-100">

                <div className="image-box">
                    <img
                        src={product.image}
                        className="card-img-top"
                        alt={product.title}
                    />
                </div>

                <div className="card-body d-flex flex-column">

                    <h5 className="card-title">
                        {product.title}
                    </h5>

                    <h4 className="price">
                        ${product.price}
                    </h4>

                    <button className="btn btn-primary mt-auto"  onClick={() => onAddToCart(product)} >
                        
                        Add to Cart

                    </button>

                </div>

            </div>

        </div>
    );
}

export default Productcard;