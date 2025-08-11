import Lottie from "lottie-react";
import anim1 from "./animations/anim1.json";
import anim2 from "./animations/anim2.json";
// import others up to anim8...

const characters = [
  { anim: anim1, x: 100, y: 400 },
  { anim: anim2, x: 300, y: 420 },
  // add more characters here with different x,y
];

export default function App() {
  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        backgroundImage: "url('/chair.jpg')",
        backgroundSize: "cover",
        position: "relative",
      }}
    >
      {characters.map((c, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${c.x}px`,
            top: `${c.y}px`,
            width: "100px",
            cursor: "pointer",
          }}
          onClick={() => alert(`Character ${i + 1} clicked`)}
        >
          <Lottie animationData={c.anim} loop />
        </div>
      ))}
    </div>
  );
}
