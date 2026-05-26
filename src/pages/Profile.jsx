import "../styles/layout.css"

function Profile() {
  return (
    <div className="app-container">
      <div className="mobile-container">

        {/* Header */}

        <div
          style={{
            padding: "24px 20px",
            borderBottom: "1px solid #e5e5e5",
            fontSize: "18px",
            fontWeight: "600",
            color: "#1d1d1d",
            backgroundColor: "white",
          }}
        >
          Account Settings
        </div>

        {/* Profile Section */}

        <div
          style={{
            padding: "24px 20px",
            backgroundColor: "#f7f8f9",
            borderBottom: "1px dashed #d9d9d9",
          }}
        >

          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "16px",
              marginBottom: "20px",
            }}
          >

            {/* Profile Image */}

            <div
              style={{
                position: "relative",
              }}
            >
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="profile"
                style={{
                  width: "72px",
                  height: "72px",
                  borderRadius: "50%",
                  objectFit: "cover",
                }}
              />

              {/* Camera Icon */}

              <div
                style={{
                  position: "absolute",
                  bottom: "0",
                  right: "0",
                  width: "22px",
                  height: "22px",
                  backgroundColor: "#6c25ff",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: "12px",
                }}
              >
                📷
              </div>
            </div>

            {/* User Details */}

            <div>
              <h3
                style={{
                  fontSize: "16px",
                  fontWeight: "700",
                  color: "#1d1d1d",
                  marginBottom: "4px",
                }}
              >
                Marry Doe
              </h3>

              <p
                style={{
                  fontSize: "14px",
                  color: "#555",
                }}
              >
                MarryDoe@gmail.com
              </p>
            </div>

          </div>

          {/* Description */}

          <p
            style={{
              fontSize: "14px",
              lineHeight: "22px",
              color: "#444",
            }}
          >
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing
            Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut
            Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>

        </div>

      </div>
    </div>
  )
}

export default Profile