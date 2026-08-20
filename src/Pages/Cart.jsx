import { useNavigate, useOutletContext } from "react-router-dom";

function Cart() {
  const { cartItems, removeFromCart } = useOutletContext();
  const navigate = useNavigate();

  let total = 0;

  for (let i = 0; i < cartItems.length; i++) {
    total = total + cartItems[i].price;
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f6f7fb",
        padding: "50px 0"
      }}
    >
      <div className="container">

        {/* Header */}
        <div className="text-center mb-5">
          <h1
            style={{
              fontWeight: "800",
              color: "#111827",
              marginBottom: "8px"
            }}
          >
            Shopping Cart
          </h1>

          <p style={{ color: "#6b7280" }}>
            Review your items before checkout
          </p>
        </div>

        {cartItems.length === 0 ? (

          /* Empty Cart */
          <div
            className="text-center"
            style={{
              background: "#fff",
              padding: "70px 20px",
              borderRadius: "20px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.06)"
            }}
          >
            <div
              style={{
                fontSize: "70px",
                marginBottom: "20px"
              }}
            >
              🛍️
            </div>

            <h3
              style={{
                fontWeight: "700",
                color: "#1f2937"
              }}
            >
              Your cart is empty
            </h3>

            <p style={{ color: "#6b7280" }}>
              Looks like you haven't added anything yet.
            </p>
          </div>

        ) : (

          <div className="row g-4">

            {/* LEFT SIDE */}
            <div className="col-lg-8">

              <div
                style={{
                  background: "#fff",
                  borderRadius: "20px",
                  padding: "25px",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.06)"
                }}
              >

                <div
                  className="d-flex justify-content-between align-items-center mb-4"
                >
                  <h4
                    style={{
                      fontWeight: "700",
                      margin: 0
                    }}
                  >
                    Cart Items
                  </h4>

                  <span
                    style={{
                      background: "#111827",
                      color: "#fff",
                      padding: "6px 14px",
                      borderRadius: "20px",
                      fontSize: "14px"
                    }}
                  >
                    {cartItems.length} Items
                  </span>
                </div>

                {cartItems.map((product, index) => (

                  <div
                    key={index}
                    className="d-flex align-items-center"
                    style={{
                      padding: "18px 0",
                      borderBottom:
                        index !== cartItems.length - 1
                          ? "1px solid #eee"
                          : "none"
                    }}
                  >

                    {/* Image */}
                    <div
                      style={{
                        width: "100px",
                        height: "100px",
                        background: "#f3f4f6",
                        borderRadius: "15px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0
                      }}
                    >
                      <img
                        src={product.image}
                        alt={product.title}
                        style={{
                          width: "85px",
                          height: "85px",
                          objectFit: "contain"
                        }}
                      />
                    </div>

                    {/* Details */}
                    <div
                      className="ms-4 flex-grow-1"
                      style={{
                        minWidth: 0
                      }}
                    >
                      <h5
                        style={{
                          fontWeight: "700",
                          color: "#111827",
                          marginBottom: "8px"
                        }}
                      >
                        {product.title}
                      </h5>

                      <p
                        style={{
                          margin: 0,
                          color: "#16a34a",
                          fontWeight: "700",
                          fontSize: "18px"
                        }}
                      >
                        ₹ {product.price}
                      </p>
                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => removeFromCart(index)}
                      style={{
                        border: "none",
                        background: "#fee2e2",
                        color: "#dc2626",
                        width: "40px",
                        height: "40px",
                        borderRadius: "10px",
                        fontSize: "18px",
                        fontWeight: "700"
                      }}
                      title="Remove"
                    >
                      ×
                    </button>

                  </div>

                ))}

              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="col-lg-4">

              <div
                style={{
                  background: "#111827",
                  color: "#fff",
                  borderRadius: "20px",
                  padding: "30px",
                  boxShadow: "0 15px 35px rgba(0,0,0,0.15)"
                }}
              >

                <h3
                  style={{
                    fontWeight: "700",
                    marginBottom: "25px"
                  }}
                >
                  Order Summary
                </h3>

                <div
                  className="d-flex justify-content-between mb-3"
                  style={{ color: "#d1d5db" }}
                >
                  <span>Products</span>
                  <span>{cartItems.length}</span>
                </div>

                <div
                  className="d-flex justify-content-between mb-3"
                  style={{ color: "#d1d5db" }}
                >
                  <span>Delivery</span>
                  <span style={{ color: "#4ade80" }}>
                    FREE
                  </span>
                </div>

                <hr
                  style={{
                    borderColor: "#374151"
                  }}
                />

                <div
                  className="d-flex justify-content-between align-items-center mb-4"
                >
                  <span
                    style={{
                      fontSize: "18px",
                      fontWeight: "600"
                    }}
                  >
                    Total
                  </span>

                  <span
                    style={{
                      fontSize: "27px",
                      fontWeight: "800",
                      color: "#4ade80"
                    }}
                  >
                    ₹{total.toFixed(2)}
                  </span>
                </div>

                <button
                  onClick={() => navigate("/payment")}
                  style={{
                    width: "100%",
                    padding: "14px",
                    border: "none",
                    borderRadius: "12px",
                    background: "#22c55e",
                    color: "#fff",
                    fontSize: "17px",
                    fontWeight: "700",
                    cursor: "pointer"
                  }}
                >
                  Proceed to Payment →
                </button>

              </div>

            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;