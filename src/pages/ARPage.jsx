import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAR } from "../context/AR.context";
import ARContainer from "../components/ARContainer";

// Animation display name mapping
const animationDisplayNames = {
  "FrogArmature|Frog_Attack": "Attack",
  "FrogArmature|Frog_Idle": "Idle",
  "FrogArmature|Frog_Jump": "Jump",
  "FrogArmature|Frog_Death": "Death",
  "RatArmature|Rat_Attack": "Attack",
  "RatArmature|Rat_Death": "Death",
  "RatArmature|Rat_Idle": "Idle",
  "RatArmature|Rat_Jump": "Jump",
  "RatArmature|Rat_Run": "Run",
  "RatArmature|Rat_Walk": "Walk",
  "SnakeArmature|Snake_Attack": "Attack",
  "SnakeArmature|Snake_Walk": "Walk",
  "SnakeArmature|Snake_Jump": "Jump",
  "SnakeArmature|Snake_Idle": "Idle",
  "SpiderArmature|Spider_Attack": "Attack",
  "SpiderArmature|Spider_Death": "Death",
  "SpiderArmature|Spider_Idle": "Idle",
  "SpiderArmature|Spider_Jump": "Jump",
  "SpiderArmature|Spider_Walk": "Walk",
  Idle: "Idle",
  Idle_2: "Idle 2",
  Attack_Headbutt: "Headbutt",
  Attack_Kick: "Kick",
  Walk: "Walk",
  Jump: "Jump",
  Gallop_Jump: "Gallop Jump",
  Gallop: "Gallop",
  Attack: "Attack",
  Eating: "Eating",
  Death: "Death",
  Run: "Run",
  WalkSlow: "Walk Slow",
};

const getAnimationNames = (selectedAnimal) => {
  if (
    selectedAnimal &&
    selectedAnimal.animations &&
    selectedAnimal.animations.length > 0
  ) {
    return selectedAnimal.animations;
  }
  return ["Idle"];
};

const getDisplayName = (animationName) => {
  return animationDisplayNames[animationName] || animationName;
};

function ARPage() {
  const {
    setIsPlaced,
    isPlaced,
    scaleUp,
    scaleDown,
    enableMove,
    rotateLeft,
    rotateRight,
    setRotation,
    selectedAnimal,
    currentAnimation,
    playAnimation,
    toggleSound,
    isSoundPlaying,
  } = useAR();

  const [showInfo, setShowInfo] = useState(true);

  useEffect(() => {
    setIsPlaced(false);
  }, []);

  const navigate = useNavigate();

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
      }}
    >
      <ARContainer showInfo={showInfo} />

      {/* Exit Button - Top Left */}
      <button
        onClick={() => {
          setIsPlaced(false);
          window.location.href = "/"; // Navigate back to home page
        }}
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          zIndex: 1000,
          padding: "10px 16px",
          borderRadius: "8px",
          border: "none",
          background: "red",
          color: "white",
          fontWeight: "bold",
          cursor: "pointer",
          fontSize: "14px",
        }}
      >
        ← Exit
      </button>

      {/* Compact Bottom Control Panel */}
      {isPlaced && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.95), rgba(0,0,0,0.85))",
            padding: "12px",
            zIndex: 1000,
            borderTop: "2px solid #a78bfa",
          }}
        >
          {/* Row 1: Rotation + Sound */}
          <div style={{ display: "flex", gap: "6px", marginBottom: "6px" }}>
            <button
              onClick={() => rotateLeft()}
              style={{
                flex: 1,
                padding: "8px",
                borderRadius: "6px",
                border: "none",
                background: "#9C27B0",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
                fontSize: "11px",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              ↺
            </button>

            <button
              onClick={() => rotateRight()}
              style={{
                flex: 1,
                padding: "8px",
                borderRadius: "6px",
                border: "none",
                background: "#9C27B0",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
                fontSize: "11px",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              ↻
            </button>

            <button
              onClick={() => setRotation([0, 0, 0])}
              style={{
                flex: 0.8,
                padding: "8px",
                borderRadius: "6px",
                border: "none",
                background: "#E91E63",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
                fontSize: "11px",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              🔄
            </button>

            <button
              onClick={toggleSound}
              style={{
                flex: 0.8,
                padding: "8px",
                borderRadius: "6px",
                border: "none",
                background: isSoundPlaying ? "#4CAF50" : "#2196F3",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
                fontSize: "11px",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              {isSoundPlaying ? "ON 🔊" : "OFF 🔇"}
            </button>
          </div>

          {/* Row 2: Scale */}
          <div style={{ display: "flex", gap: "6px", marginBottom: "6px" }}>
            <button
              onClick={scaleDown}
              style={{
                flex: 1,
                padding: "8px",
                borderRadius: "6px",
                border: "none",
                background: "#FF6B6B",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
                fontSize: "14px",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              −
            </button>

            <div
              style={{
                flex: 2,
                padding: "8px",
                background: "rgba(255,255,255,0.1)",
                borderRadius: "6px",
                color: "white",
                fontSize: "10px",
                fontWeight: "bold",
                textAlign: "center",
              }}
            >
              Size
            </div>

            <button
              onClick={scaleUp}
              style={{
                flex: 1,
                padding: "8px",
                borderRadius: "6px",
                border: "none",
                background: "#4CAF50",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
                fontSize: "14px",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              +
            </button>
          </div>

          {/* Row 3: Reposition + Info Toggle */}
          <div style={{ display: "flex", gap: "6px", marginBottom: "6px" }}>
            <button
              onClick={enableMove}
              style={{
                flex: 1,
                padding: "8px",
                borderRadius: "6px",
                border: "none",
                background: "#2196F3",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
                fontSize: "11px",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Reposition📍
            </button>

            <button
              onClick={() => setShowInfo(!showInfo)}
              style={{
                flex: 1,
                padding: "8px",
                borderRadius: "6px",
                border: "none",
                background: showInfo ? "#a78bfa" : "rgba(167, 139, 250, 0.3)",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
                fontSize: "11px",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Info ℹ️
            </button>
          </div>

          {/* Row 4: Animation Selector */}
          <div
            style={{
              display: "flex",
              gap: "6px",
              alignItems: "center",
              padding: "8px",
              background: "rgba(255,255,255,0.1)",
              borderRadius: "6px",
              fontSize: "14px",
            }}
          >
            <label
              style={{
                color: "white",
                fontSize: "12px",
                fontWeight: "bold",
                opacity: 0.7,
                minWidth: "50px",
              }}
            >
              Animation:
            </label>
            <select
              value={currentAnimation}
              onChange={(e) => playAnimation(e.target.value)}
              style={{
                flex: 1,
                padding: "6px 8px",
                borderRadius: "5px",
                border: "1px solid rgba(168, 85, 247, 0.4)",
                background: "rgba(168, 85, 247, 0.15)",
                color: "white",
                fontWeight: "600",
                cursor: "pointer",
                fontSize: "12px",
              }}
            >
              {getAnimationNames(selectedAnimal).map((animName) => (
                <option key={animName} value={animName}>
                  {getDisplayName(animName)}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
}

export default ARPage;
