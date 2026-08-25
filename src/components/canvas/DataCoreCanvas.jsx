import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars, useScroll } from '@react-three/drei';
import * as THREE from 'three';

import NeuralNetwork from './NeuralNetwork';

// This component reads the user's scroll percentage and moves the camera
const CameraRig = () => {
  const scroll = useScroll();
  
  useFrame((state) => {
    // scroll.offset goes from 0.0 to 1.0 as the user scrolls down
    const offset = scroll.offset;
    
    // We start at Z = 8. As we scroll, we fly forward through the deep neural layers (down to Z = -75)
    const targetZ = 8 - (offset * 83);
    
    // We also gently rotate the camera as we fly through
    const targetRotZ = offset * Math.PI * 0.25;
    
    // Smoothly animate the camera to the target positions
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.05);
    state.camera.rotation.z = THREE.MathUtils.lerp(state.camera.rotation.z, targetRotZ, 0.05);
  });
  
  return null;
};

import CompanionOrb from './CompanionOrb';

const DataCoreScene = () => {
  return (
    <>
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <NeuralNetwork />
      <CompanionOrb />
      <CameraRig />
    </>
  );
};

export default DataCoreScene;
