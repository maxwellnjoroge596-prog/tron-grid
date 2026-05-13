// src/components/CyberGlobe.jsx
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';

// The Inner Core (Solid glowing orb)
const Core = ({ isAres }) => {
  return (
    <Sphere args={[1.2, 32, 32]}>
      <meshStandardMaterial 
        emissive={isAres ? "#ef4444" : "#06b6d4"} 
        emissiveIntensity={2} 
        color="#000" 
        wireframe={true}
      />
    </Sphere>
  );
};

// The Outer Shield (Distorted liquid metal effect)
const Shield = ({ isAres }) => {
  const mesh = useRef(null);
  useFrame((state) => {
    // Rotates the shield over time
    mesh.current.rotation.x = state.clock.getElapsedTime() * 0.2;
    mesh.current.rotation.y = state.clock.getElapsedTime() * 0.3;
  });

  return (
    <Sphere args={[2.2, 100, 100]} ref={mesh}>
      <MeshDistortMaterial 
        color={isAres ? "#7f1d1d" : "#155e75"} 
        attach="material" 
        distort={0.5} // Amount of distortion
        speed={1.5} // Speed of wiggle
        roughness={0}
        metalness={1}
        wireframe
        transparent
        opacity={0.3}
      />
    </Sphere>
  );
};

// Floating Particles (Starfield)
const Particles = ({ isAres }) => {
  const count = 200;
  const mesh = useRef();
  
  // Create random positions
  const positions = React.useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;     // x
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10; // y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10; // z
    }
    return pos;
  }, []);

  useFrame(() => {
    mesh.current.rotation.y += 0.001; // Slow spin of the universe
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute 
          attach="attributes-position" 
          count={count} 
          array={positions} 
          itemSize={3} 
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.05} 
        color={isAres ? "red" : "cyan"} 
        transparent 
        opacity={0.8} 
      />
    </points>
  );
};

const CyberGlobe = ({ isAres }) => {
  return (
    <div className="w-full h-full relative">
      <Canvas camera={{ position: [0, 0, 4.5] }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        
        {/* Render our 3D objects */}
        <Core isAres={isAres} />
        <Shield isAres={isAres} />
        <Particles isAres={isAres} />
        
        {/* Allow user to rotate globe with mouse */}
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
      
      {/* Overlay Text */}
      <div className="absolute bottom-4 left-0 w-full text-center pointer-events-none">
        <div className={`text-[10px] tracking-[0.5em] font-bold ${isAres ? 'text-red-500' : 'text-cyan-400'} animate-pulse`}>
          RENDER_ENGINE: WEBGL_ACTIVE
        </div>
      </div>
    </div>
  );
};

export default CyberGlobe;