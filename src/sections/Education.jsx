import Section from "../components/Section";

const Education = () => {
  return (
    <Section id="education">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3">
          <span className="text-cyber-green">06.</span> Education
        </h2>

        <div className="relative border-l border-white/10 ml-3 md:ml-6 space-y-12">
            
            <div className="relative pl-8 md:pl-12">
                <div className="absolute -left-[5px] top-0 w-3 h-3 rounded-full bg-cyber-green shadow-[0_0_10px_#00ff9d]"></div>
                
                <h3 className="text-2xl font-bold text-white">B.Tech CSE (Cybersecurity)</h3>
                <h4 className="text-xl text-cyber-green font-mono mt-1">Lovely Professional University</h4>
                <p className="text-gray-400 text-sm mt-1 mb-4">2023 – 2027</p>
                
                <div className="glass inline-block px-4 py-2 rounded border border-white/10">
                    <span className="text-gray-300">CGPA: </span>
                    <span className="text-white font-bold">6.0</span>
                </div>
            </div>

        </div>
      </div>
    </Section>
  );
};

export default Education;
