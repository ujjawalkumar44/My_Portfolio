import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll } from '@react-three/drei';
import * as THREE from 'three';

const CompanionOrb = () => {
  const orbRef = useRef();
  const scroll = useScroll();

  useFrame((state) => {
    if (!orbRef.current) return;

    const offset = scroll.offset; // 0.0 to 1.0
    const time = state.clock.getElapsedTime();
    
    // 1. Natural bobbing animation
    const bobOffset = Math.sin(time * 2) * 0.15;

    // 2. Scroll-based positioning
    // Calculate where the camera currently is
    const cameraZ = 8 - (offset * 10);
    
    // Position the orb ahead of the camera
    const targetZ = cameraZ - 3; 
    
    let targetX = 0;
    let targetY = bobOffset;

    // As user scrolls down towards projects (offset > 0.2), the orb moves to the side
    // to "present" the projects without blocking the text.
    if (offset > 0.2) {
      targetX = 2; // Move right
      targetY = 1 + bobOffset; // Move slightly up
    }

    // Smoothly interpolate orb position for a "floating/following" feel
    orbRef.current.position.x = THREE.MathUtils.lerp(orbRef.current.position.x, targetX, 0.05);
    orbRef.current.position.y = THREE.MathUtils.lerp(orbRef.current.position.y, targetY, 0.05);
    orbRef.current.position.z = THREE.MathUtils.lerp(orbRef.current.position.z, targetZ, 0.05);

    // 3. Pulsing effect
    const pulse = 1 + Math.sin(time * 4) * 0.05;
    orbRef.current.scale.set(pulse, pulse, pulse);
  });

  return (
    <group ref={orbRef}>
      {/* Solid glowing core */}
      <mesh>
        <sphereGeometry args={[0.1, 32, 32]} />
        <meshStandardMaterial 
          color="#ffffff" 
          emissive="#ffffff" 
          emissiveIntensity={2} 
        />
      </mesh>
      
      {/* Transparent energy halo */}
      <mesh>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshStandardMaterial 
          color="#3b82f6" 
          transparent 
          opacity={0.4} 
          blending={THREE.AdditiveBlending} 
          depthWrite={false}
        />
      </mesh>
      
      {/* Orb casts blue light onto the surrounding data particles */}
      <pointLight color="#3b82f6" intensity={2} distance={4} />
    </group>
  );
};

export default CompanionOrb;
