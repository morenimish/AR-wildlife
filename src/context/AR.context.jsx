import { createContext, useContext, useState, useRef, useEffect } from "react";
import animals from "../data/animals";

const ARContext = createContext(null);

export const ARProvider = ({ children }) => {
  // Animal Data
  const [animalList] = useState(animals);
  const [selectedAnimal, setSelectedAnimal] = useState(animals[0]);

  // Placement State
  const [isPlaced, setIsPlaced] = useState(false);

  // Audio Handling
  const audioRef = useRef(new Audio());
  const [isSoundPlaying, setIsSoundPlaying] = useState(false);

  // Scale State - Initialize with animal's default scale
  const getDefaultScale = () => {
    return selectedAnimal?.defaultScale || 0.3;
  };

  const [scale, setScale] = useState(getDefaultScale());

  // Update scale when animal changes
  useEffect(() => {
    setScale(getDefaultScale());
  }, [selectedAnimal]);

  // Rotation State - Start with proper orientation
  const [rotation, setRotation] = useState([0, 0, 0]);

  // Position Offset (for finger-based movement)
  const [positionOffset, setPositionOffset] = useState({ x: 0, y: 0, z: 0 });

  // Move State
  const [isMoveMode, setIsMoveMode] = useState(false);

  // Touch Mode (rotate or move)
  const [touchMode, setTouchMode] = useState("rotate");

  // Animation State - Initialize with first available animation
  const getFirstAnimation = () => {
    if (
      selectedAnimal &&
      selectedAnimal.animations &&
      selectedAnimal.animations.length > 0
    ) {
      return selectedAnimal.animations[0];
    }
    return "Idle";
  };

  const [currentAnimation, setCurrentAnimation] = useState(getFirstAnimation());

  // Update animation when animal changes
  useEffect(() => {
    const firstAnim = getFirstAnimation();
    setCurrentAnimation(firstAnim);
  }, [selectedAnimal]);

  const playAnimation = (animationName) => {
    setCurrentAnimation(animationName);
  };

  // Scale Functions
  const scaleUp = () => setScale((prev) => Math.min(prev + 0.1, 5));
  const scaleDown = () => setScale((prev) => Math.max(0.05, prev - 0.1));

  // Rotation Functions (Y and X axes)
  const rotateY = (delta) => {
    setRotation((r) => [r[0], r[1] + delta * 0.01, r[2]]);
  };

  const rotateX = (delta) => {
    setRotation((r) => [r[0] + delta * 0.01, r[1], r[2]]);
  };

  const rotateLeft = () => setRotation((r) => [r[0], r[1] + 0.2, r[2]]);
  const rotateRight = () => setRotation((r) => [r[0], r[1] - 0.2, r[2]]);

  // Rotation Functions for finger control
  const rotatePitch = (delta) => {
    // X-axis rotation (up/down)
    setRotation((r) => [r[0] + delta * 0.01, r[1], r[2]]);
  };

  const rotateRoll = (delta) => {
    // Z-axis rotation (left/right tilt)
    setRotation((r) => [r[0], r[1], r[2] + delta * 0.01]);
  };

  const resetPosition = () => {
    setPositionOffset({ x: 0, y: 0, z: 0 });
  };

  // Move Mode
  const enableMove = () => {
    setIsMoveMode(true);
    setIsPlaced(false);
  };

  const disableMove = () => {
    setIsMoveMode(false);
  };

  // Toggle Touch Mode
  const toggleTouchMode = () => {
    setTouchMode((prev) => (prev === "rotate" ? "move" : "rotate"));
  };

  // Audio Toggle
  const toggleSound = () => {
    if (!selectedAnimal?.sound) return;

    if (isSoundPlaying) {
      audioRef.current.pause();
      setIsSoundPlaying(false);
    } else {
      audioRef.current.src = selectedAnimal.sound;
      audioRef.current.loop = true;
      audioRef.current.play().catch(() => {});
      setIsSoundPlaying(true);
    }
  };

  // Change Animal
  const changeAnimal = (id) => {
    const found = animalList.find((a) => a.id === id);
    if (!found) return;

    setSelectedAnimal(found);
    setIsPlaced(false);
    setScale(found?.defaultScale || 0.3);
    setRotation([0, 0, 0]);
    setPositionOffset({ x: 0, y: 0, z: 0 });
    setTouchMode("rotate");

    audioRef.current.pause();
    setIsSoundPlaying(false);
  };

  // Reset AR State
  const resetARState = () => {
    setIsPlaced(false);
    setScale(getDefaultScale());
    setRotation([0, 0, 0]);
    setPositionOffset({ x: 0, y: 0, z: 0 });
    setIsMoveMode(false);
    setTouchMode("rotate");
    audioRef.current.pause();
    setIsSoundPlaying(false);
  };

  return (
    <ARContext.Provider
      value={{
        animalList,
        selectedAnimal,
        changeAnimal,

        isPlaced,
        setIsPlaced,
        resetARState,

        toggleSound,
        isSoundPlaying,

        scale,
        scaleUp,
        scaleDown,

        rotation,
        rotateLeft,
        rotateRight,
        setRotation,
        rotatePitch,
        rotateRoll,
        rotateX,
        rotateY,

        positionOffset,
        // moveY,
        resetPosition,

        isMoveMode,
        enableMove,
        disableMove,

        touchMode,
        toggleTouchMode,

        currentAnimation,
        playAnimation,
      }}
    >
      {children}
    </ARContext.Provider>
  );
};

export const useAR = () => {
  const context = useContext(ARContext);
  if (!context) {
    throw new Error("useAR must be used inside ARProvider");
  }
  return context;
};
