import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaFileDownload } from "react-icons/fa";
import Section from "../components/Section";

const Hero = () => {
  return (
    <div id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-black/50 to-cyber-black z-0 pointer-events-none" />
      
      <div className="text-center z-10 px-4">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1 }}
        >
            <h2 className="text-cyber-green font-mono text-lg md:text-xl mb-4 tracking-widest uppercase">
              System Online
            </h2>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter text-white">
              SACHIN <span className="text-gray-500">KUMAR</span>
            </h1>
            <div className="h-1 w-24 bg-cyber-green mx-auto mb-6 rounded-full shadow-[0_0_10px_#00ff9d]" />
            <h3 className="text-xl md:text-2xl text-gray-300 mb-8 font-light">
               Cybersecurity Student | Ethical Hacking | Network Security
            </h3>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="max-w-2xl mx-auto text-gray-400 mb-10 leading-relaxed"
        >
          Specializing in Azure Security, automated threat detection, and Linux administration.
          Building simplified security solutions for complex digital environments.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a 
            href="/resume.pdf" 
            target="_blank"
            rel="noopener noreferrer"
            download
            className="flex items-center gap-2 px-8 py-3 bg-cyber-green/10 border border-cyber-green text-cyber-green rounded hover:bg-cyber-green hover:text-black transition-all duration-300 font-bold tracking-wide"
          >
            <FaFileDownload /> DOWNLOAD RESUME
          </a>
          <a 
            href="#contact" 
            className="flex items-center gap-2 px-8 py-3 border border-gray-600 text-gray-300 rounded hover:border-white hover:text-white transition-all duration-300"
          >
            <FaEnvelope /> CONTACT ME
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 flex justify-center gap-6 text-gray-400"
        >
          <a href="https://github.com/Dksinghxd" target="_blank" rel="noopener noreferrer" className="hover:text-cyber-green transform hover:scale-110 transition-all">
            <FaGithub size={28} />
          </a>
          <a href="https://www.linkedin.com/in/sachin-kumar-b07b61245" target="_blank" rel="noopener noreferrer" className="hover:text-cyber-green transform hover:scale-110 transition-all">
            <FaLinkedin size={28} />
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
