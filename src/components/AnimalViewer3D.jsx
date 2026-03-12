import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  useGLTF,
  Center,
  PresentationControls,
} from "@react-three/drei";
import { Suspense } from "react";

function Model({ url }) {
  const { scene } = useGLTF(url);
  return (
    <Center>
      <primitive object={scene} scale={0.3} />
    </Center>
  );
}

export default function AnimalViewer3D({ model }) {
  return (
    <Canvas
      style={{ width: "100%", height: "100%" }}
      camera={{ position: [1, 0, 3], fov: 50 }}
    >
      <ambientLight intensity={2.5} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} />
      <pointLight position={[-5, -5, 5]} intensity={0.8} />

      <Suspense fallback={null}>
        <Model url={model} />
      </Suspense>

      <OrbitControls
        enableZoom={true}
        enablePan={true}
        autoRotate={true}
        autoRotateSpeed={4}
      />
    </Canvas>
  );
}
