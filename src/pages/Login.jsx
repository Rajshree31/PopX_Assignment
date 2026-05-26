import "../styles/layout.css"
import { useNavigate } from "react-router-dom"

function Login() {

  const navigate = useNavigate()

  return (
    <div className="app-container">
      <div className="mobile-container">

        <div
          style={{
            padding: "40px 20px",
          }}
        >
          <h1
            style={{
              fontSize: "30px",
              fontWeight: "700",
              lineHeight: "38px",
              color: "#1d1d1d",
              marginBottom: "14px",
            }}
          >
            Signin to your
            <br />
            PopX account
          </h1>

          <p
            style={{
              fontSize: "18px",
              color: "#777",
              lineHeight: "26px",
              marginBottom: "30px",
            }}
          >
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit,
          </p>

          {/* Email */}

          <div style={{ marginBottom: "22px" }}>
            <label
              style={{
                color: "#6c25ff",
                fontSize: "14px",
                fontWeight: "600",
                display: "block",
                marginBottom: "6px",
              }}
            >
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter email address"
              style={{
                width: "100%",
                height: "46px",
                border: "1px solid #d9d9d9",
                borderRadius: "6px",
                padding: "0 14px",
                fontSize: "15px",
                outline: "none",
              }}
            />
          </div>

          {/* Password */}

          <div style={{ marginBottom: "24px" }}>
            <label
              style={{
                color: "#6c25ff",
                fontSize: "14px",
                fontWeight: "600",
                display: "block",
                marginBottom: "6px",
              }}
            >
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              style={{
                width: "100%",
                height: "46px",
                border: "1px solid #d9d9d9",
                borderRadius: "6px",
                padding: "0 14px",
                fontSize: "15px",
                outline: "none",
              }}
            />
          </div>

          {/* Login Button */}

          <button
            onClick={() => navigate("/profile")}
            style={{
              width: "100%",
              height: "46px",
              backgroundColor: "#cbcbcb",
              color: "white",
              border: "none",
              borderRadius: "6px",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Login
          </button>

        </div>

      </div>
    </div>
  )
}

export default Login