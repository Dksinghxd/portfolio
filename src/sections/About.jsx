import Section from "../components/Section";

const About = () => {
  return (
    <Section id="about" className="bg-cyber-black/50">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-3">
          <span className="text-cyber-green">01.</span> About Me
        </h2>
        
        <div className="glass p-8 rounded-lg md:flex gap-8 items-center border border-white/5">
          <div className="flex-1 space-y-4 text-gray-300 leading-relaxed font-light">
            <p>
              I'm currently pursuing a B.Tech in Computer Science Engineering with a specialization in Cybersecurity at 
              <span className="text-white font-medium"> Lovely Professional University</span> (2023–2027). 
              My academic journey is complemented by hands-on experience through internships, certifications, and self-directed lab projects.
            </p>
            <p>
              My focus areas include <span className="text-cyber-green">Microsoft Azure cloud security</span>, 
              identity and access management frameworks, Linux system administration, and security information and event management.
            </p>
            <p>
              I'm particularly interested in developing automated security solutions that enhance threat detection capabilities 
              while reducing manual workload for security teams.
            </p>
          </div>
          
          <div className="mt-8 md:mt-0 relative group">
             {/* Simple visual element instead of image if no image provided */}
             <div className="w-48 h-48 border-2 border-cyber-green rounded-lg flex items-center justify-center relative overflow-hidden bg-cyber-green/5">
                <div className="absolute inset-0 bg-cyber-green/20 blur-xl group-hover:blur-2xl transition-all"></div>
                <span className="text-6xl font-mono text-cyber-green z-10 font-bold">{`{SK}`}</span>
             </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
