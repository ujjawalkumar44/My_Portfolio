import { useState, useEffect } from 'react';

const roles = [
  'Aspiring AI/ML Engineer',
  'Machine Learning Enthusiast',
  'Deep Learning Explorer',
  'GenAI Developer',
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 65);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 35);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  return (
    <section className="relative z-10 w-full h-screen flex flex-col justify-center items-center text-center px-4 pointer-events-none">
      <div className="pointer-events-auto animate-fade-in-up" style={{ animationDelay: '0.2s', opacity: 0 }}>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full border border-blue-500/30 bg-blue-500/10 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-glow-pulse"></span>
          <span className="font-mono-custom text-blue-400 text-xs tracking-widest uppercase">B.Tech CSE • KIIT • 2027</span>
        </div>

        {/* Name */}
        <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight leading-none">
          Ujjawal Kumar
        </h1>

        {/* Typewriter Role */}
        <div className="h-10 flex items-center justify-center mb-8">
          <h2 className="text-xl md:text-2xl text-gray-400 font-light">
            <span className="text-gradient font-semibold">{displayed}</span>
            <span className="inline-block w-0.5 h-5 ml-1 bg-blue-400 animate-pulse"></span>
          </h2>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {['Machine Learning', 'Deep Learning', 'Generative AI', 'NLP'].map((tag) => (
            <span key={tag} className="px-3 py-1 text-xs text-gray-400 border border-white/10 rounded-full bg-white/5">
              {tag}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#projects" className="btn-primary">
            <span>Explore Projects</span>
            <span>↓</span>
          </a>
          <a href="/Ujjawal_Kumar_Resume.pdf" target="_blank" rel="noreferrer" className="btn-secondary">
            View Resume ↗
          </a>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600 animate-float">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-gray-600 to-transparent"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
