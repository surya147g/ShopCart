function Order() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f7fa",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "30px 15px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "550px",
          background: "#ffffff",
          borderRadius: "25px",
          padding: "45px 35px",
          textAlign: "center",
          boxShadow: "0 15px 40px rgba(0, 0, 0, 0.10)",
        }}
      >

        {/* Success Icon */}

        <div
          style={{
            width: "90px",
            height: "90px",
            margin: "0 auto 25px",
            borderRadius: "50%",
            background: "#e8f8ef",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "65px",
              height: "65px",
              borderRadius: "50%",
              background: "#198754",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "38px",
              fontWeight: "700",
            }}
          >
            ✓
          </div>
        </div>

        {/* Title */}

        <h1
          style={{
            color: "#198754",
            fontSize: "30px",
            fontWeight: "800",
            marginBottom: "15px",
          }}
        >
          Order Placed!
        </h1>

        <p
          style={{
            color: "#555",
            fontSize: "17px",
            marginBottom: "30px",
          }}
        >
          Your order has been placed successfully.
        </p>

        {/* Delivery Box */}

        <div
          style={{
            background: "#f8f9fa",
            borderRadius: "15px",
            padding: "20px",
            marginBottom: "25px",
          }}
        >
          <div
            style={{
              fontSize: "35px",
              marginBottom: "8px",
            }}
          >
            🚚
          </div>

          <h4
            style={{
              color: "#212529",
              fontWeight: "700",
              marginBottom: "8px",
            }}
          >
            Delivery on the way
          </h4>

          <p
            style={{
              color: "#777",
              marginBottom: "0",
              fontSize: "14px",
            }}
          >
            Your order will be delivered shortly.
          </p>
        </div>

        {/* Thank You */}

        <h5
          style={{
            color: "#6c757d",
            fontWeight: "500",
            marginBottom: "25px",
          }}
        >
          Thank you for choosing us! ❤️
        </h5>

        {/* Status */}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "8px",
            color: "#198754",
            fontSize: "14px",
            fontWeight: "600",
          }}
        >
          <span
            style={{
              width: "9px",
              height: "9px",
              background: "#198754",
              borderRadius: "50%",
              display: "inline-block",
            }}
          ></span>

          Order Confirmed
        </div>

      </div>
    </div>
  );
}

export default Order;