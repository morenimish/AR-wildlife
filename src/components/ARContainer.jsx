import { Canvas } from "@react-three/fiber";
import { XR, XRButton } from "@react-three/xr";
import Experience from "./Experience";

function ARContainer({ showInfo }) {
  return (
    <>
      <XRButton
        mode="AR"
        sessionInit={{
          requiredFeatures: ["hit-test", "dom-overlay"],
          domOverlay: { root: document.body },
        }}
        style={{
          position: "absolute",
          bottom: "8%",
          left: "50%",
          transform: "translateX(-50%)",
          backgroundColor: "rgba(255, 120, 0, 0.8)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          color: "white",
          padding: "10px 20px",
          borderRadius: "50px",
          fontSize: "11px",
          fontWeight: "700",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          border: "1px solid rgba(255, 255, 255, 0.3)",
          boxShadow:
            "0 10px 30px rgba(0, 0, 0, 0.3), inset 0 0 10px rgba(255, 255, 255, 0.2)",
          cursor: "pointer",
          zIndex: 1000,
          transition: "all 0.4s ease",
        }}
      >
        {(status) => {
          if (status === "entered") return "";
          if (status === "unsupported") return "AR Not Supported";
          if (status === "entering") return "Loading...";
          return "Start AR";
        }}
      </XRButton>

      <Canvas
        style={{
          position: "fixed",
          inset: 0,
        }}
      >
        <XR>
          <Experience showInfo={showInfo} />
        </XR>
      </Canvas>
    </>
  );
}

export default ARContainer;
