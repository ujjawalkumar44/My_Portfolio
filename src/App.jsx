import { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ScrollControls, Scroll } from '@react-three/drei';
import DataCoreScene from './components/canvas/DataCoreCanvas';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import About from './components/sections/About';
import Education from './components/sections/Education';
import Certifications from './components/sections/Certifications';
import Contact from './components/sections/Contact';

function App() {
  const [pages, setPages] = useState(4.5);

  useEffect(() => {
    const handleResize = () => {
      // On mobile (<768px), elements stack vertically so we need more scroll height
      if (window.innerWidth < 768) {
        setPages(20);
      } else {
        setPages(11);
      }
    };

    handleResize(); // Set initial value
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="w-full h-screen bg-[#050505]">
      {/* Fixed UI Layer (Never scrolls away) */}
      <Navbar />

      {/* 3D and Scrollable UI Layer */}
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 8], fov: 60 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          
          {/* ScrollControls takes over scrolling and maps it to the 3D scene. */}
          <ScrollControls pages={pages} damping={0.25}>
            
            {/* The 3D Models and Camera Rig */}
            <DataCoreScene />
            
            {/* The HTML UI that scrolls over the 3D background */}
            <Scroll html style={{ width: '100%' }}>
              <Hero />
              <About />
              <Projects />
              <Education />
              <Skills />
              <Certifications />
              <Contact />
            </Scroll>

          </ScrollControls>
        </Suspense>
      </Canvas>
    </div>
  );
}

export default App;
