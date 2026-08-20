import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Payment() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    cardNumber: "",
    cvv: "",
  });

  const [errors, setErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);

  const formatCardNumber = (value) => {
    const raw = value.replace(/\D/g, "").slice(0, 16);
    return raw.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "cardNumber") {
      setFormData((prev) => ({
        ...prev,
        cardNumber: formatCardNumber(value),
      }));
    } else if (name === "cvv") {
      setFormData((prev) => ({
        ...prev,
        cvv: value.replace(/\D/g, "").slice(0, 4),
      }));
    }

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validate = () => {
    const newErrors = {};
    const rawCard = formData.cardNumber.replace(/\s/g, "");

    if (!rawCard) {
      newErrors.cardNumber = "Card number is required.";
    } else if (rawCard.length < 13 || rawCard.length > 16) {
      newErrors.cardNumber = "Enter a valid 13–16 digit card number.";
    }

    if (!formData.cvv) {
      newErrors.cvv = "CVV is required.";
    } else if (formData.cvv.length < 3) {
      newErrors.cvv = "CVV must be 3 or 4 digits.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      navigate("/order");
    }, 1500);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        padding: "40px 15px",
      }}
    >
      <div className="container">

        {/* TOP TITLE */}

        <div className="text-center mb-4">
          <h2
            style={{
              fontWeight: "700",
              color: "#222",
              marginBottom: "5px",
            }}
          >
            Checkout
          </h2>

          <p style={{ color: "#777" }}>
            Complete your payment to place the order
          </p>
        </div>

        <div className="row justify-content-center">

          <div className="col-lg-8">

            <div
              className="row"
              style={{
                backgroundColor: "#fff",
                borderRadius: "15px",
                overflow: "hidden",
                boxShadow: "0 5px 25px rgba(0,0,0,0.08)",
              }}
            >

              {/* LEFT SIDE */}

              <div
                className="col-md-5"
                style={{
                  backgroundColor: "#0d6efd",
                  color: "#fff",
                  padding: "35px",
                }}
              >

                <h4
                  style={{
                    fontWeight: "700",
                    marginBottom: "30px",
                  }}
                >
                  Payment
                </h4>

                <div
                  style={{
                    backgroundColor: "rgba(255,255,255,0.12)",
                    borderRadius: "12px",
                    padding: "20px",
                    marginBottom: "25px",
                  }}
                >
                  <p
                    style={{
                      fontSize: "13px",
                      opacity: "0.8",
                      marginBottom: "8px",
                    }}
                  >
                    CARD NUMBER
                  </p>

                  <h5
                    style={{
                      letterSpacing: "2px",
                      wordBreak: "break-word",
                    }}
                  >
                    {formData.cardNumber || "•••• •••• •••• ••••"}
                  </h5>

                  <div
                    style={{
                      marginTop: "25px",
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <small style={{ opacity: "0.7" }}>
                        CARD HOLDER
                      </small>
                      <br />
                      <span>YOUR NAME</span>
                    </div>

                    <div>
                      <small style={{ opacity: "0.7" }}>
                        CVV
                      </small>
                      <br />
                      <span>
                        {formData.cvv
                          ? "•••"
                          : "•••"}
                      </span>
                    </div>
                  </div>
                </div>

                <p
                  style={{
                    fontSize: "14px",
                    lineHeight: "1.7",
                    opacity: "0.85",
                  }}
                >
                  Your payment is processed securely.
                  Your card details are protected.
                </p>

              </div>

              {/* RIGHT SIDE */}

              <div
                className="col-md-7"
                style={{
                  padding: "35px",
                }}
              >

                <h4
                  style={{
                    fontWeight: "700",
                    color: "#222",
                    marginBottom: "25px",
                  }}
                >
                  Enter Card Details
                </h4>

                <form onSubmit={handleSubmit} noValidate>

                  {/* CARD NUMBER */}

                  <div className="mb-4">

                    <label
                      htmlFor="cardNumber"
                      className="form-label"
                      style={{
                        fontWeight: "600",
                      }}
                    >
                      Card Number
                    </label>

                    <input
                      id="cardNumber"
                      name="cardNumber"
                      type="text"
                      inputMode="numeric"
                      className={`form-control ${
                        errors.cardNumber
                          ? "is-invalid"
                          : ""
                      }`}
                      placeholder="1234 5678 9101 1121"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      disabled={isProcessing}
                      style={{
                        height: "50px",
                        borderRadius: "8px",
                      }}
                    />

                    {errors.cardNumber && (
                      <div className="invalid-feedback">
                        {errors.cardNumber}
                      </div>
                    )}

                  </div>

                  {/* CVV */}

                  <div className="mb-4">

                    <label
                      htmlFor="cvv"
                      className="form-label"
                      style={{
                        fontWeight: "600",
                      }}
                    >
                      CVV / CVC
                    </label>

                    <input
                      id="cvv"
                      name="cvv"
                      type="password"
                      inputMode="numeric"
                      className={`form-control ${
                        errors.cvv
                          ? "is-invalid"
                          : ""
                      }`}
                      placeholder="123"
                      value={formData.cvv}
                      onChange={handleChange}
                      disabled={isProcessing}
                      style={{
                        height: "50px",
                        borderRadius: "8px",
                      }}
                    />

                    {errors.cvv && (
                      <div className="invalid-feedback">
                        {errors.cvv}
                      </div>
                    )}

                  </div>

                  {/* SECURITY */}

                  <div
                    style={{
                      backgroundColor: "#f8f9fa",
                      borderRadius: "8px",
                      padding: "12px",
                      marginBottom: "20px",
                      textAlign: "center",
                      fontSize: "13px",
                      color: "#666",
                    }}
                  >
                    🔒 Secure payment • Your details are protected
                  </div>

                  {/* BUTTON */}

                  <button
                    type="submit"
                    disabled={isProcessing}
                    style={{
                      width: "100%",
                      height: "52px",
                      border: "none",
                      borderRadius: "8px",
                      backgroundColor: isProcessing
                        ? "#999"
                        : "#0d6efd",
                      color: "#fff",
                      fontSize: "16px",
                      fontWeight: "700",
                    }}
                  >
                    {isProcessing ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                          aria-hidden="true"
                        ></span>

                        Processing...
                      </>
                    ) : (
                      "Pay Now →"
                    )}
                  </button>

                </form>

              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Payment;