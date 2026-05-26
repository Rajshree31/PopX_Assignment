import { Link } from "react-router-dom"
import "../styles/layout.css"

function Landing() {
  return (
    <div className="app-container">
      <div className="mobile-container">

        <div
          style={{
            position: "absolute",
            bottom: "35px",
            left: "0",
            width: "100%",
            padding: "0 20px",
          }}
        >
          <h1
            style={{
              fontSize: "30px",
              fontWeight: "700",
              color: "#1d1d1d",
              marginBottom: "10px",
              lineHeight: "36px",
            }}
          >
            Welcome to PopX
          </h1>

          <p
            style={{
              color: "#777",
              fontSize: "18px",
              lineHeight: "26px",
              marginBottom: "28px",
            }}
          >
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit,
          </p>

          <Link
            to="/signup"
            style={{
              textDecoration: "none",
            }}
          >
            <button
              style={{
                width: "100%",
                height: "46px",
                backgroundColor: "#6c25ff",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer",
                marginBottom: "12px",
              }}
            >
              Create Account
            </button>
          </Link>

          <Link
            to="/login"
            style={{
              textDecoration: "none",
            }}
          >
            <button
              style={{
                width: "100%",
                height: "46px",
                backgroundColor: "#cebafb",
                color: "#1d1d1d",
                border: "none",
                borderRadius: "8px",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Already Registered? Login
            </button>
          </Link>

        </div>

      </div>
    </div>
  )
}

export default Landing