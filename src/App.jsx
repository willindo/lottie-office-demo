import { useState } from "react";
import Lottie from "lottie-react";
import sampleAnimation from "./sample-animation.json";

export default function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        backgroundImage: "url('/Lottie Lego.gif')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
      }}
    >
      {/* Lottie Character */}
      <div
        style={{
          position: "absolute",
          bottom: "50px",
          left: "100px",
          width: "150px",
          cursor: "pointer",
        }}
        onClick={() => setShowModal(true)}
      >
        <Lottie
          animationData={sampleAnimation}
          loop
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Simple Modal */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          onClick={() => setShowModal(false)}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <h2>Character Clicked!</h2>
            <p>This is where your modal content would go.</p>
          </div>
        </div>
      )}
    </div>
  );
}
