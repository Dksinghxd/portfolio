import Section from "../components/Section";

const Skills = () => {
  const skills = {
    "Languages": ["C", "C++", "Python", "Java", "JavaScript"],
    "Frontend": ["React", "HTML", "CSS", "Tailwind CSS"],
    "Backend & Tools": ["Node.js", "Git", "GitHub", "VS Code"],
    "Cybersecurity": ["Azure Security", "Linux", "Nmap", "Wireshark", "Burp Suite"]
  };

  return (
    <Section id="skills">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3">
          <span className="text-cyber-green">02.</span> Skills & Expertise
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {Object.entries(skills).map(([category, items], index) => (
             <div 
               key={category} 
               className="glass p-6 rounded-xl border border-white/5 hover:-translate-y-1 transition-transform duration-300"
             >
               <h3 className="text-xl font-bold text-cyber-green mb-4">{category}</h3>
               <div className="flex flex-wrap gap-3">
                 {items.map((skill) => (
                   <span 
                     key={skill}
                     className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 hover:border-cyber-green hover:text-white transition-colors"
                   >
                     {skill}
                   </span>
                 ))}
               </div>
             </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Skills;
