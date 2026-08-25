import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-black/20 backdrop-blur-md border-b border-white/5">
      <div className="text-xl font-bold text-white tracking-widest">
        U.KUMAR<span className="text-blue-500">.</span>
      </div>
      
      {/* Desktop Menu */}
      <div className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
        <a href="#projects" className="hover:text-white transition-colors">Projects</a>
        <a href="#skills" className="hover:text-white transition-colors">Skills</a>
        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        <a href="/Ujjawal_Kumar_Resume.pdf" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Resume</a>
        <a 
          href="https://github.com/ujjawalkumar44" 
          target="_blank" 
          rel="noreferrer"
          className="text-blue-400 hover:text-blue-300 transition-colors"
        >
          GitHub ↗
        </a>
      </div>

      {/* Mobile Hamburger Icon */}
      <button 
        className="md:hidden text-white"
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
        </svg>
      </button>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-black/90 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-4 shadow-2xl md:hidden">
          <a href="#projects" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white">Projects</a>
          <a href="#skills" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white">Skills</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white">Contact</a>
          <a href="/Ujjawal_Kumar_Resume.pdf" target="_blank" rel="noreferrer" onClick={() => setIsOpen(false)} className="text-gray-300 hover:text-white">Resume</a>
          <a 
            href="https://github.com/ujjawalkumar44" 
            target="_blank" 
            rel="noreferrer"
            className="text-blue-400"
          >
            GitHub ↗
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
