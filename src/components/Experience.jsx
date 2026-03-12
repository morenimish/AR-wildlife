import { useRef, useState, useEffect, Suspense } from "react";
import * as THREE from "three";
import { useHitTest, Interactive } from "@react-three/xr";
import {
  useGLTF,
  useAnimations,
  ContactShadows,
  Html,
  Billboard,
} from "@react-three/drei";
import { useAR } from "../context/AR.context";

/* -------------------- Animal Info -------------------- */

function AnimalInfo({ name, info, onSound, playing }) {
  return (
    <Billboard>
      <Html center distanceFactor={2}>
        <div
          style={{
            background: "rgba(0,0,0,0.85)",
            padding: "12px",
            borderRadius: "12px",
            width: "220px",
            color: "white",
            textAlign: "center",
            fontSize: "12px",
          }}
        >
          <h3 style={{ margin: "0 0 4px 0", fontSize: "15px" }}>{name}</h3>
          <p style={{ margin: "0 0 8px 0", fontSize: "10px", opacity: 0.9 }}>
            {info}
          </p>

          <button
            onClick={onSound}
            style={{
              width: "100%",
              padding: "8px 12px",
              borderRadius: "6px",
              border: "none",
              background: "#2196F3",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: "11px",
            }}
          >
            {playing ? "🔇 Stop" : "🔊 Sound"}
          </button>
        </div>
      </Html>
    </Billboard>
  );
}

/* -------------------- Animal Model -------------------- */

function AnimalModel({ url, scale, rotation, animationName }) {
  const { scene, animations } = useGLTF(url);
  const { actions, names } = useAnimations(animations, scene);
  const [availableAnimations, setAvailableAnimations] = useState([]);

  useEffect(() => {
    if (names && names.length > 0) {
      setAvailableAnimations(names);
    }
  }, [names, url]);

  useEffect(() => {
    if (!actions || !availableAnimations || availableAnimations.length === 0)
      return;

    // Stop all animations
    Object.values(actions).forEach((action) => {
      action?.stop();
    });

    // Try to play the requested animation
    if (animationName && actions[animationName]) {
      actions[animationName]?.reset().fadeIn(0.5).play();
    } else if (availableAnimations.length > 0) {
      // If requested animation doesn't exist, play first available
      const firstAnimation = availableAnimations[0];
      if (actions[firstAnimation]) {
        actions[firstAnimation]?.reset().fadeIn(0.5).play();
      }
    }
  }, [animationName, actions, availableAnimations]);

  useEffect(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const height = box.max.y - box.min.y;
    scene.position.y = height / 2;
  }, [scene]);

  return (
    <>
      <primitive
        object={scene}
        scale={[scale, scale, scale]}
        rotation={rotation}
      />
      <ContactShadows opacity={0.5} scale={3} blur={1.5} far={3} />
    </>
  );
}

/* -------------------- Experience -------------------- */

function Experience({ showInfo = true }) {
  const {
    selectedAnimal,
    isPlaced,
    setIsPlaced,
    toggleSound,
    isSoundPlaying,
    rotation,
    rotateLeft,
    rotateRight,
    scale,
    scaleUp,
    scaleDown,
    isMoveMode,
    disableMove,
    rotatePitch,
    rotateRoll,
    setRotation,
    currentAnimation,
  } = useAR();

  const reticleRef = useRef();
  const [transform, setTransform] = useState(null);
  const touchStartRef = useRef({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  /* -------- Event Listeners for Button Controls -------- */
  useEffect(() => {
    const handleScaleUp = () => scaleUp();
    const handleScaleDown = () => scaleDown();
    const handleMoveModel = () => setIsPlaced(false);

    window.addEventListener("scaleUp", handleScaleUp);
    window.addEventListener("scaleDown", handleScaleDown);
    window.addEventListener("moveModel", handleMoveModel);

    return () => {
      window.removeEventListener("scaleUp", handleScaleUp);
      window.removeEventListener("scaleDown", handleScaleDown);
      window.removeEventListener("moveModel", handleMoveModel);
    };
  }, [scaleUp, scaleDown, setIsPlaced]);

  /* -------- Touch Rotation Control -------- */
  useEffect(() => {
    if (!isPlaced) return;

    const handleTouchStart = (e) => {
      if (e.touches.length === 0) return;
      setIsDragging(true);
      touchStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
      console.log("👆 Touch started");
    };

    const handleTouchMove = (e) => {
      if (!isDragging || e.touches.length === 0) return;

      const currentX = e.touches[0].clientX;
      const currentY = e.touches[0].clientY;

      const deltaX = currentX - touchStartRef.current.x;
      const deltaY = currentY - touchStartRef.current.y;

      console.log("✋ Rotating: deltaX =", deltaX, "deltaY =", deltaY);

      // Horizontal swipe = Yaw (Z-axis rotation / side-to-side)
      // Vertical swipe = Pitch (X-axis rotation / up-down)
      rotatePitch(deltaY); // Up/down swipe rotates pitch
      rotateRoll(deltaX); // Left/right swipe rotates roll

      // Update touch start for continuous tracking
      touchStartRef.current = { x: currentX, y: currentY };
    };

    const handleTouchEnd = () => {
      console.log("✋ Touch ended");
      setIsDragging(false);
    };

    document.addEventListener("touchstart", handleTouchStart, false);
    document.addEventListener("touchmove", handleTouchMove, false);
    document.addEventListener("touchend", handleTouchEnd, false);

    return () => {
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isPlaced, isDragging, rotatePitch, rotateRoll]);

  /* -------- Hit Test -------- */
  useHitTest((hitMatrix) => {
    if (!reticleRef.current) return;

    const pos = new THREE.Vector3();
    const quat = new THREE.Quaternion();
    const scl = new THREE.Vector3();

    hitMatrix.decompose(pos, quat, scl);

    const euler = new THREE.Euler().setFromQuaternion(quat);
    euler.x = 0;
    euler.z = 0;

    const flatQuat = new THREE.Quaternion().setFromEuler(euler);

    reticleRef.current.position.lerp(pos, 0.25);
    reticleRef.current.quaternion.slerp(flatQuat, 0.25);
    reticleRef.current.visible = !isPlaced && !isMoveMode;
  });

  /* -------- Place Model -------- */
  const handleSelect = () => {
    if (!reticleRef.current) return;

    setTransform({
      pos: reticleRef.current.position.clone(),
      rot: reticleRef.current.quaternion.clone(),
    });

    if (!isPlaced) {
      setIsPlaced(true);
      disableMove();
    }
  };

  useEffect(() => {
    if (!isPlaced) setTransform(null);
  }, [isPlaced]);

  const handleResetRotation = () => {
    setRotation([0, Math.PI, 0]);
  };

  return (
    <>
      <ambientLight intensity={2} />

      <Interactive onSelect={handleSelect}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} visible={false}>
          <planeGeometry args={[100, 100]} />
        </mesh>
      </Interactive>

      {!isPlaced && (
        <mesh ref={reticleRef} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.12, 0.15, 32]} />
          <meshBasicMaterial color="#00ff00" transparent opacity={0.8} />
        </mesh>
      )}

      {isPlaced && transform && selectedAnimal && (
        <group
          position={[transform.pos.x, transform.pos.y, transform.pos.z]}
          quaternion={transform.rot}
        >
          <pointLight position={[0, 1, 0]} intensity={2} />

          <Suspense fallback={null}>
            <group>
              <AnimalModel
                url={selectedAnimal.model}
                scale={scale || selectedAnimal.defaultScale}
                rotation={rotation}
                animationName={currentAnimation}
              />

              <group position={[0, 1.5, 0]}>
                {showInfo && (
                  <AnimalInfo
                    name={selectedAnimal.name}
                    info={selectedAnimal.info}
                    onSound={toggleSound}
                    playing={isSoundPlaying}
                  />
                )}
              </group>
            </group>
          </Suspense>
        </group>
      )}

      {/* No extra UI - all controls in bottom panel */}
    </>
  );
}

export default Experience;
