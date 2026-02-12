import { useState } from "react";
import bgImage from "../assets/download.jpg";

function ToggleCard() {
  const [showMore, setShowMore] = useState(false);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.blurBackground}></div>

        <div style={styles.content}>
          <h2 style={styles.heading}>
            Hi Hari <span style={{ color: "#990C0F" }}>♥</span>
          </h2>

          <p style={styles.paragraph}>
            I don’t say this enough, but you really matter to me. The way you
            handle things, the way you try even when you’re tired, the way you
            support me. Being with you feels easy and safe, and that’s something
            I never take for granted.
          </p>

          {showMore && (
            <p style={styles.paragraph}>
              With Valentine’s Day here and your birthday coming up, I just want
              you to know how much I appreciate you. I hope this year brings you
              everything you’ve been working so hard for. Advance Happy Birthday
              and Valient's day and Love you{" "}
              <span style={{ color: "#990C0F" }}>♥</span>
            </p>
          )}

          <button style={styles.button} onClick={() => setShowMore(!showMore)}>
            {showMore ? "Show Less" : "Show More"}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    position: "relative",
    width: "420px",
    padding: "30px",
    borderRadius: "16px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
    overflow: "hidden",
    fontFamily: "cursive",
    marginLeft: "550px",
  },

  blurBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundImage: `url(${bgImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    filter: "blur(1.5px)",
    transform: "scale(1.1)",
  },

  content: {
    position: "relative",
    zIndex: 1,
  },

  heading: {
    color: "#1e1e1e",
    marginBottom: "15px",
  },

  paragraph: {
    color: "#1e1e1e",
    fontSize: "20px",
  },

  button: {
    marginTop: "15px",
    padding: "10px 16px",
    borderRadius: "8px",
    border: "3px solid #9E0B0F",
    color: "#ffffff",
    backgroundColor: "#990C0F",
    cursor: "pointer",
  },
};

export default ToggleCard;
