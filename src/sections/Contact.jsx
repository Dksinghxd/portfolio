import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";
import Section from "../components/Section";

const Contact = () => {
  return (
    <Section id="contact" className="pb-20">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          <span className="text-cyber-green">07.</span> Get In Touch
        </h2>
        
        <p className="text-gray-300 max-w-xl mx-auto mb-12 leading-relaxed">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-12">
            <a 
                href="mailto:sachinsingh47841@gmail.com" 
                className="glass p-6 rounded-lg border border-white/10 hover:border-cyber-green/50 hover:-translate-y-1 transition-all group flex flex-col items-center gap-4"
            >
                <div className="w-12 h-12 rounded-full bg-cyber-green/10 flex items-center justify-center text-cyber-green group-hover:bg-cyber-green group-hover:text-black transition-colors">
                    <FaEnvelope size={20} />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-white mb-1">Email</h3>
                    <p className="text-gray-400 text-sm">sachinsingh47841@gmail.com</p>
                </div>
            </a>

            <a 
                href="tel:+916207835588" 
                className="glass p-6 rounded-lg border border-white/10 hover:border-cyber-green/50 hover:-translate-y-1 transition-all group flex flex-col items-center gap-4"
            >
                <div className="w-12 h-12 rounded-full bg-cyber-green/10 flex items-center justify-center text-cyber-green group-hover:bg-cyber-green group-hover:text-black transition-colors">
                    <FaPhone size={20} />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-white mb-1">Phone</h3>
                    <p className="text-gray-400 text-sm">+91 6207835588</p>
                </div>
            </a>
        </div>

        <div className="flex justify-center gap-8">
            <a href="https://github.com/Dksinghxd" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyber-green transition-colors transform hover:scale-110">
                <FaGithub size={32} />
            </a>
            <a href="https://www.linkedin.com/in/sachin-kumar-b07b61245" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyber-green transition-colors transform hover:scale-110">
                <FaLinkedin size={32} />
            </a>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
