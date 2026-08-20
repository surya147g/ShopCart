import React from "react";

export default function Home() {
  const features = [
    {
      icon: "👔",
      title: "Premium Collection",
      text: "Latest shirts and t-shirts for every occasion.",
    },
    {
      icon: "🚚",
      title: "Fast Delivery",
      text: "Quick and safe delivery to your doorstep.",
    },
    {
      icon: "💳",
      title: "Secure Payment",
      text: "100% safe and secure payment experience.",
    },
  ];

  return (
    <div
      style={{
        background: "#f8f9fa",
        fontFamily: "Arial, sans-serif",
        minHeight: "100vh",
      }}
    >
      {/* HERO SECTION */}

      <section
        style={{
          background: "linear-gradient(135deg,#111,#333)",
          color: "white",
          padding: "80px 20px",
        }}
      >
        <div className="container">
          <div className="row align-items-center">
            {/* Left */}

            <div className="col-lg-6">
              <p
                style={{
                  color: "#ffc107",
                  letterSpacing: "2px",
                  fontWeight: "bold",
                }}
              >
                HIGHFIVE ONLINE FASHION
              </p>

              <h1
                style={{
                  fontSize: "55px",
                  fontWeight: "900",
                  lineHeight: "1.2",
                }}
              >
                Men's Fashion <br />
                Starts Here
              </h1>

              <p
                style={{
                  color: "#d1d1d1",
                  fontSize: "18px",
                  marginTop: "20px",
                }}
              >
                Discover premium fashion collections with stylish shirts,
                t-shirts and modern outfits for every man.
              </p>

              {/* Normal Text */}

              <div
                style={{
                  display: "flex",
                  gap: "30px",
                  marginTop: "30px",
                  fontWeight: "700",
                }}
              >
                <span style={{ color: "#ffc107" }}>Shop Now</span>
                <span style={{ color: "#ffffff" }}>Explore Collection</span>
              </div>
            </div>

            {/* Right */}

            <div className="col-lg-6 text-center mt-5 mt-lg-0">
              <div
                style={{
                  width: "300px",
                  height: "300px",
                  background: "#ffc107",
                  borderRadius: "50%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontSize: "120px",
                  margin: "auto",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
                }}
              >
                👕
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY SECTION */}

      <section style={{ padding: "60px 20px", background: "#fff" }}>
        <div className="container text-center">
          <h2 style={{ fontWeight: "800", marginBottom: "40px" }}>
            Shop By Category
          </h2>

          <div className="row g-4">
            <div className="col-md-4">
              <div
                style={{
                  background: "#f1f3f5",
                  padding: "35px",
                  borderRadius: "15px",
                }}
              >
                <div style={{ fontSize: "60px" }}>👔</div>
                <h4>Shirts</h4>
                <p>Formal & Casual Shirts</p>
              </div>
            </div>

            <div className="col-md-4">
              <div
                style={{
                  background: "#fff3cd",
                  padding: "35px",
                  borderRadius: "15px",
                }}
              >
                <div style={{ fontSize: "60px" }}>👕</div>
                <h4>T-Shirts</h4>
                <p>Oversized, Printed & Plain</p>
              </div>
            </div>

            <div className="col-md-4">
              <div
                style={{
                  background: "#dbeafe",
                  padding: "35px",
                  borderRadius: "15px",
                }}
              >
                <div style={{ fontSize: "60px" }}>👖</div>
                <h4>Lower Wear</h4>
                <p>Jeans, Cargo & Joggers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}

      <section style={{ padding: "60px 20px", background: "#f8f9fa" }}>
        <div className="container text-center">
          <h2 style={{ fontWeight: "800", marginBottom: "40px" }}>
            Why Choose HighFive?
          </h2>

          <div className="row g-4">
            {features.map((item, index) => (
              <div className="col-md-4" key={index}>
                <div
                  style={{
                    background: "white",
                    padding: "30px",
                    borderRadius: "15px",
                    boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
                  }}
                >
                  <div style={{ fontSize: "45px" }}>{item.icon}</div>

                  <h4
                    style={{
                      marginTop: "15px",
                      fontWeight: "700",
                    }}
                  >
                    {item.title}
                  </h4>

                  <p style={{ color: "#666" }}>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFFER SECTION */}

      <section
        style={{
          background: "#111",
          color: "white",
          textAlign: "center",
          padding: "60px 20px",
        }}
      >
        <div className="container">
          <h2
            style={{
              color: "#ffc107",
              fontWeight: "800",
            }}
          >
            SPECIAL OFFER
          </h2>

          <h3
            style={{
              marginTop: "15px",
              fontWeight: "700",
            }}
          >
            Upgrade Your Wardrobe Today
          </h3>

          <p
            style={{
              color: "#d1d1d1",
              marginTop: "15px",
            }}
          >
            Premium styles. Affordable prices. Best quality for every man.
          </p>

          {/* Normal Text Only */}

          <p
            style={{
              color: "#ffc107",
              fontWeight: "700",
              fontSize: "18px",
              marginTop: "25px",
            }}
          >
            Start Shopping
          </p>
        </div>
      </section>
    </div>
  );
}