import { useState } from "react";
import avatar from "./assets/avatar.jpg";

function App() {
  const hobbies = ["Gaming", "Music", "Coding", "Football"];

  // Online / Offline state
  const [isOnline, setIsOnline] = useState(false);

  // Dark / Light mode state
  const [darkMode, setDarkMode] = useState(false);

  // Like count state
  const [likes, setLikes] = useState(0);

  // Change online status
  const handleStatus = () => {
    setIsOnline(!isOnline);
  };

  // Change theme
  const handleTheme = () => {
    setDarkMode(!darkMode);
  };

  // Add like
  const handleLike = () => {
    setLikes(likes + 1);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: darkMode ? "#0f172a" : "#dbeafe",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
        transition: "0.3s",
      }}
    >
      <div
        style={{
          width: "500px",
          backgroundColor: darkMode ? "#1e293b" : "white",
          color: darkMode ? "white" : "black",
          borderRadius: "20px",
          padding: "30px",
          boxShadow: "0 0 15px rgba(0,0,0,0.2)",
          textAlign: "center",
          transition: "0.3s",
        }}
      >
        <img
          src={avatar}
          alt="avatar"
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />

        <div style={{ marginTop: "20px", lineHeight: "2" }}>
          <p>
            <strong>Name:</strong> Thanh Khoi
          </p>

          <p>
            <strong>Student ID:</strong> HE190838
          </p>

          <p>
            <strong>Class name:</strong> SE2004-NJ
          </p>

          <p>
            <strong>Major:</strong> Software Engineering
          </p>
        </div>

        <div style={{ marginTop: "30px" }}>
          <h2>My hobbies:</h2>

          <ul style={{ listStyle: "none", padding: 0 }}>
            {hobbies.map((hobby, index) => (
              <li key={index}>{hobby}</li>
            ))}
          </ul>
        </div>

        <p
          style={{
            marginTop: "20px",
            fontSize: "18px",
            fontWeight: "bold",
            color: isOnline ? "#16a34a" : "#dc2626",
          }}
        >
          Current Status: {isOnline ? "Online" : "Offline"}
        </p>

        <div
          style={{
            marginTop: "30px",
            display: "flex",
            justifyContent: "center",
            gap: "15px",
          }}
        >
          {/* Online / Offline Button */}
          <button
            onClick={handleStatus}
            style={{
              padding: "10px 20px",
              border: "none",
              backgroundColor: isOnline ? "#16a34a" : "#dc2626",
              color: "white",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            {isOnline ? "Online" : "Offline"}
          </button>

          {/* Dark / Light Mode Button */}
          <button
            onClick={handleTheme}
            style={{
              padding: "10px 20px",
              border: "none",
              backgroundColor: darkMode ? "#faf5f5" : "#334155",
              color: darkMode ? "black" : "white",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        <div style={{ marginTop: "20px" }}>
          <button
            onClick={handleLike}
            style={{
              padding: "10px 25px",
              border: "none",
              backgroundColor: "#facc15",
              color: "white",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            👍 Like: {likes}
          </button>
        </div>     
      </div>
    </div>
  );
}

export default App;