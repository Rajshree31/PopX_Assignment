import "../styles/layout.css"
import { useNavigate } from "react-router-dom"

function Signup() {

  const navigate = useNavigate()

  return (
    <div className="app-container">
      <div className="mobile-container">

        <div
          style={{
            padding: "30px 20px",
            position: "relative",
            minHeight: "100%",
          }}
        >

          <h1
            style={{
              fontSize: "30px",
              fontWeight: "700",
              lineHeight: "38px",
              color: "#1d1d1d",
              marginBottom: "28px",
            }}
          >
            Create your
            <br />
            PopX account
          </h1>

          {/* Full Name */}

          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>
              Full Name*
            </label>

            <input
              type="text"
              placeholder="Marry Doe"
              style={inputStyle}
            />
          </div>

          {/* Phone */}

          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>
              Phone number*
            </label>

            <input
              type="text"
              placeholder="Marry Doe"
              style={inputStyle}
            />
          </div>

          {/* Email */}

          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>
              Email address*
            </label>

            <input
              type="email"
              placeholder="Marry Doe"
              style={inputStyle}
            />
          </div>

          {/* Password */}

          <div style={{ marginBottom: "20px" }}>
            <label style={labelStyle}>
              Password *
            </label>

            <input
              type="password"
              placeholder="Marry Doe"
              style={inputStyle}
            />
          </div>

          {/* Company */}

          <div style={{ marginBottom: "24px" }}>
            <label style={labelStyle}>
              Company name
            </label>

            <input
              type="text"
              placeholder="Marry Doe"
              style={inputStyle}
            />
          </div>

          {/* Radio */}

          <div style={{ marginBottom: "80px" }}>
            <p
              style={{
                fontSize: "14px",
                marginBottom: "12px",
                color: "#1d1d1d",
                fontWeight: "500",
              }}
            >
              Are you an Agency?*
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "20px",
              }}
            >
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "15px",
                }}
              >
                <input type="radio" name="agency" defaultChecked />
                Yes
              </label>

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "15px",
                }}
              >
                <input type="radio" name="agency" />
                No
              </label>
            </div>
          </div>

          {/* Button */}

          <button
            onClick={() => navigate("/profile")}
            style={{
              position: "absolute",
              bottom: "30px",
              left: "20px",
              width: "calc(100% - 40px)",
              height: "46px",
              backgroundColor: "#6c25ff",
              color: "white",
              border: "none",
              borderRadius: "6px",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Create Account
          </button>

        </div>

      </div>
    </div>
  )
}

const labelStyle = {
  color: "#6c25ff",
  fontSize: "13px",
  fontWeight: "600",
  marginBottom: "6px",
  display: "block",
}

const inputStyle = {
  width: "100%",
  height: "46px",
  border: "1px solid #d9d9d9",
  borderRadius: "6px",
  padding: "0 14px",
  fontSize: "15px",
  outline: "none",
}

export default Signup