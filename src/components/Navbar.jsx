import { useState, useEffect } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { SiHackthebox } from "react-icons/si";

const Navbar = ({ backgroundEnabled, setBackgroundEnabled }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Smooth scroll handler
  const alignScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed w-full top-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => alignScroll('home')}>
            <span className="text-cyber-green text-2xl font-bold tracking-tighter flex items-center gap-2">
              <SiHackthebox /> SACHIN
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => alignScroll(item.toLowerCase())}
                  className="text-gray-300 hover:text-cyber-green transition-colors px-3 py-2 rounded-md text-sm font-medium uppercase tracking-wider"
                >
                  {item}
                </button>
              ))}
              
              <button 
                onClick={() => setBackgroundEnabled(!backgroundEnabled)}
                className={`ml-4 px-3 py-1 rounded border ${backgroundEnabled ? 'border-cyber-green text-cyber-green' : 'border-gray-600 text-gray-600'} text-xs font-mono transition-all`}
              >
                BG:{backgroundEnabled ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
             <button 
                onClick={() => setBackgroundEnabled(!backgroundEnabled)}
                className={`px-2 py-1 rounded border ${backgroundEnabled ? 'border-cyber-green text-cyber-green' : 'border-gray-600 text-gray-600'} text-xs font-mono`}
              >
                {backgroundEnabled ? 'BG:ON' : 'OFF'}
              </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => alignScroll(item.toLowerCase())}
                className="text-gray-300 hover:text-cyber-green block px-3 py-2 rounded-md text-base font-medium w-full text-left"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
