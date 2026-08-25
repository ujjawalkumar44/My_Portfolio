import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const NeuralNetwork = () => {
  const groupRef = useRef();

  // Define the layers of the Neural Network
  // Since the page is much longer, we need many more layers
  const layers = [
    { z: 0, count: 12, radius: 4 },     // Hero
    { z: -12, count: 16, radius: 5 },   // About
    { z: -24, count: 16, radius: 5 },   // Projects
    { z: -36, count: 12, radius: 4 },   // Education
    { z: -48, count: 16, radius: 5 },   // Skills
    { z: -60, count: 16, radius: 5 },   // Certifications
    { z: -72, count: 12, radius: 4 },   // Contact
    { z: -84, count: 8, radius: 3 }     // Deep background
  ];

  const nodes = useMemo(() => {
    const nodePositions = [];
    layers.forEach((layer) => {
      for (let i = 0; i < layer.count; i++) {
        const angle = (i / layer.count) * Math.PI * 2;
        
        // Add random noise for organic feel
        const noiseX = (Math.random() * 1.5) - 0.75;
        const noiseY = (Math.random() * 1.5) - 0.75;
        const noiseZ = (Math.random() * 2) - 1;

        const x = Math.cos(angle) * layer.radius + noiseX;
        const y = Math.sin(angle) * layer.radius + noiseY;
        
        nodePositions.push(new THREE.Vector3(x, y, layer.z + noiseZ));
      }
    });
    return nodePositions;
  }, []);

  const lines = useMemo(() => {
    const lineVertices = [];
    let currentIndex = 0;
    
    for (let l = 0; l < layers.length - 1; l++) {
      const currentLayerCount = layers[l].count;
      const nextLayerCount = layers[l + 1].count;
      
      const currentLayerNodes = nodes.slice(currentIndex, currentIndex + currentLayerCount);
      const nextLayerNodes = nodes.slice(currentIndex + currentLayerCount, currentIndex + currentLayerCount + nextLayerCount);
      
      currentLayerNodes.forEach((node) => {
        for(let c = 0; c < 3; c++) {
           const randomNextNode = nextLayerNodes[Math.floor(Math.random() * nextLayerNodes.length)];
           lineVertices.push(node, randomNextNode);
        }
      });
      
      currentIndex += currentLayerCount;
    }
    
    return new THREE.BufferGeometry().setFromPoints(lineVertices);
  }, [nodes]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.z += delta * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* The Nodes */}
      {nodes.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={2} />
        </mesh>
      ))}
      
      {/* The Synapses */}
      <lineSegments geometry={lines}>
        <lineBasicMaterial color="#3b82f6" transparent opacity={0.15} />
      </lineSegments>
    </group>
  );
};

export default NeuralNetwork;
