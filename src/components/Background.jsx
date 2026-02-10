import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ParticleField = () => {
  const count = 2000;
  const mesh = useRef();

  const particles = useMemo(() => {
    const temp = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      temp[i * 3] = (Math.random() - 0.5) * 10; // x
      temp[i * 3 + 1] = (Math.random() - 0.5) * 10; // y
      temp[i * 3 + 2] = (Math.random() - 0.5) * 10; // z
    }
    return temp;
  }, []);

  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.x += delta * 0.05;
      mesh.current.rotation.y += delta * 0.07;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.length / 3}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.015}
        color="#00ff9d"
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
};

const Background = ({ enabled }) => {
  if (!enabled) return null;

  return (
    <div className="absolute inset-0 z-[-1] bg-black">
      <Canvas camera={{ position: [0, 0, 3], fov: 75 }}>
        <color attach="background" args={['#050505']} />
        <ParticleField />
      </Canvas>
    </div>
  );
};

export default Background;
