import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAR } from "../context/AR.context";
import AnimalViewer3D from "../components/AnimalViewer3D";

function AnimalModal({
  animal,
  onClose,
  onOpenAR,
  onPlaySound,
  isSoundPlaying,
}) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0, 0, 0, 0.6)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 999,
        padding: "16px",
        animation: "fadeIn 0.3s ease-out",
      }}
      onClick={onClose}
    >
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <div
        style={{
          background: "linear-gradient(135deg, #27272a 0%, #18181b 100%)",
          borderRadius: "24px",
          overflow: "hidden",
          maxWidth: "500px",
          width: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow:
            "0 50px 100px rgba(0, 0, 0, 0.7), 0 0 50px rgba(168, 85, 247, 0.2)",
          border: "1px solid rgba(168, 85, 247, 0.3)",
          animation: "slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "24px",
            right: "24px",
            background: "rgba(0, 0, 0, 0.6)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            color: "white",
            width: "44px",
            height: "44px",
            borderRadius: "50%",
            fontSize: "24px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 20,
            transition: "all 0.3s",
            backdropFilter: "blur(10px)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(0, 0, 0, 0.8)";
            e.currentTarget.style.transform = "scale(1.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(0, 0, 0, 0.6)";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          ✕
        </button>

        {/* Content */}
        <div style={{ padding: "28px", position: "relative", zIndex: 10 }}>
          <h2
            style={{
              color: "white",
              fontSize: "28px",
              fontWeight: "800",
              margin: "0 0 8px 0",
            }}
          >
            {animal.name}
          </h2>
          <div
            style={{
              width: "50px",
              height: "3px",
              background: "linear-gradient(90deg, #a78bfa 0%, #ec4899 100%)",
              borderRadius: "2px",
              marginBottom: "20px",
            }}
          />

          <p
            style={{
              color: "#cbd5e1",
              fontSize: "14px",
              lineHeight: "1.7",
              marginBottom: "24px",
            }}
          >
            {animal.info}
          </p>

          {/* 3D Preview */}
          <div
            style={{
              marginBottom: "12px",
              fontSize: "11px",
              fontWeight: "700",
              color: "#94a3b8",
              textTransform: "uppercase",
            }}
          >
            3D Preview
          </div>
          <div
            style={{
              background:
                "linear-gradient(135deg, rgba(168, 85, 247, 0.1), rgba(236, 72, 153, 0.1))",
              borderRadius: "12px",
              overflow: "hidden",
              marginBottom: "24px",
              height: "280px",
              border: "1px solid rgba(168, 85, 247, 0.2)",
            }}
          >
            <AnimalViewer3D model={animal.model} />
          </div>

          {/* Buttons */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <button
              onClick={onPlaySound}
              style={{
                width: "100%",
                padding: "12px 20px",
                background: "rgba(168, 85, 247, 0.2)",
                border: "1px solid rgba(168, 85, 247, 0.3)",
                color: "white",
                borderRadius: "10px",
                fontWeight: "600",
                cursor: "pointer",
                fontSize: "14px",
                transition: "all 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(168, 85, 247, 0.35)";
                e.currentTarget.style.borderColor = "rgba(168, 85, 247, 0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(168, 85, 247, 0.2)";
                e.currentTarget.style.borderColor = "rgba(168, 85, 247, 0.3)";
              }}
            >
              {isSoundPlaying ? "🔇 Stop Sound" : "🔊 Play Sound"}
            </button>

            <div style={{ display: "flex", gap: "12px" }}>
              <button
                onClick={onClose}
                style={{
                  flex: 1,
                  padding: "12px 20px",
                  background: "rgba(71, 85, 105, 0.4)",
                  border: "1px solid rgba(148, 163, 184, 0.2)",
                  color: "white",
                  borderRadius: "10px",
                  fontWeight: "600",
                  cursor: "pointer",
                  fontSize: "14px",
                  transition: "all 0.3s",
                  backdropFilter: "blur(10px)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(71, 85, 105, 0.6)";
                  e.currentTarget.style.borderColor =
                    "rgba(148, 163, 184, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(71, 85, 105, 0.4)";
                  e.currentTarget.style.borderColor =
                    "rgba(148, 163, 184, 0.2)";
                }}
              >
                Close
              </button>
              <button
                onClick={onOpenAR}
                style={{
                  flex: 1,
                  padding: "12px 20px",
                  background:
                    "linear-gradient(135deg, #a78bfa 0%, #ec4899 100%)",
                  border: "none",
                  color: "white",
                  borderRadius: "10px",
                  fontWeight: "700",
                  cursor: "pointer",
                  fontSize: "14px",
                  transition: "all 0.3s",
                  boxShadow: "0 8px 32px rgba(168, 85, 247, 0.4)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    "0 12px 48px rgba(168, 85, 247, 0.6)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 32px rgba(168, 85, 247, 0.4)";
                }}
              >
                🎯 View in AR
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Home() {
  const navigate = useNavigate();
  const { animalList, changeAnimal, toggleSound, isSoundPlaying } = useAR();
  const [selectedAnimal, setSelectedAnimal] = useState(null);

  const handleOpenAR = () => {
    if (selectedAnimal) {
      changeAnimal(selectedAnimal.id);
      setSelectedAnimal(null);
      navigate("/ar");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        background: "#09090b",
        color: "white",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header with Navigation */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          margin: "0 auto",
          width: "100%",
          marginBottom: "20px",
          marginTop: "20px",
          flexShrink: 0,
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "28px",
              fontWeight: "700",
              margin: "0 0 8px 0",
              color: "white",
              letterSpacing: "-0.5px",
            }}
          >
            🦁 Wildlife
          </h1>
          <p style={{ fontSize: "13px", color: "#94a3b8", margin: "0" }}>
            Tap any animal to explore in 3D and AR
          </p>
        </div>

        <button
          onClick={() => navigate("/")}
          style={{
            padding: "5px 8px",
            background: "rgba(168, 85, 247, 0.15)",
            border: "1px solid rgba(168, 85, 247, 0.3)",
            color: "white",
            borderRadius: "8px",
            fontWeight: "600",
            cursor: "pointer",
            fontSize: "10px",
            transition: "all 0.3s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(168, 85, 247, 0.25)";
            e.currentTarget.style.borderColor = "rgba(168, 85, 247, 0.5)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(168, 85, 247, 0.15)";
            e.currentTarget.style.borderColor = "rgba(168, 85, 247, 0.3)";
          }}
        >
          ← Back
        </button>
      </div>

      {/* Scrollable List Container */}
      <div
        style={{
          // maxWidth: "100vw",
          width: "100%",
          flex: 1,
          overflowY: "scroll",
          paddingRight: "5px",
          // paddingBottom: "150px",
          // paddingTop: "10px",
        }}
      >
        {animalList.map((animal) => (
          <div
            key={animal.id}
            onClick={() => setSelectedAnimal(animal)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "12px",
              marginBottom: "8px",
              borderRadius: "10px",
              background: "rgba(168, 85, 247, 0.08)",
              border: "1px solid rgba(168, 85, 247, 0.15)",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(168, 85, 247, 0.15)";
              e.currentTarget.style.borderColor = "rgba(168, 85, 247, 0.3)";
              e.currentTarget.style.transform = "translateX(4px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(168, 85, 247, 0.08)";
              e.currentTarget.style.borderColor = "rgba(168, 85, 247, 0.15)";
              e.currentTarget.style.transform = "translateX(0)";
            }}
          >
            {/* Thumbnail */}
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "8px",
                overflow: "hidden",
                background: "#18181b",
                flexShrink: 0,
                backgroundImage: animal.image ? `url(${animal.image})` : "none",
                backgroundSize: "cover",
                backgroundPosition: "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
              }}
            >
              {!animal.image && "🐾"}
            </div>

            {/* Content */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <h3
                style={{
                  margin: "0",
                  fontSize: "15px",
                  fontWeight: "600",
                  color: "white",
                }}
              >
                {animal.name}
              </h3>
              <p
                style={{
                  margin: "2px 0 0 0",
                  fontSize: "11px",
                  color: "#94a3b8",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {animal.info.substring(0, 50)}...
              </p>
            </div>

            {/* Arrow */}
            <div style={{ fontSize: "16px", color: "#a78bfa", flexShrink: 0 }}>
              →
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedAnimal && (
        <AnimalModal
          animal={selectedAnimal}
          onClose={() => setSelectedAnimal(null)}
          onOpenAR={handleOpenAR}
          onPlaySound={toggleSound}
          isSoundPlaying={isSoundPlaying}
        />
      )}
    </div>
  );
}

export default Home;
