import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import Section from "../components/Section";

const Projects = () => {
  const projects = [
    {
      title: "Zaika Vault – Recipe Sharing Platform",
      description: "A full-stack MERN recipe-sharing platform allowing users to create, share, and explore recipes with secure authentication and clean UI.",
      tech: ["MongoDB", "Express", "React", "Node.js"],
      github: "https://github.com/Dksinghxd/RACIPE-SHARING",
      color: "from-orange-500/20 to-pink-500/20"
    },
    {
      title: "MERN Project Collection",
      description: "A comprehensive collection of MERN-based applications showcasing backend API design, frontend integration, and full-stack development patterns.",
      tech: ["MERN Stack", "REST APIs", "JWT Auth"],
      github: "https://github.com/Dksinghxd/MERN",
      color: "from-blue-500/20 to-cyan-500/20"
    }
  ];

  return (
    <Section id="projects">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3">
          <span className="text-cyber-green">03.</span> Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
             <div 
               key={index} 
               className="glass group relative overflow-hidden rounded-xl p-6 border border-white/10 transition-all hover:border-cyber-green/50"
             >
               <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
               
               <div className="relative z-10">
                 <div className="flex justify-between items-start mb-4">
                   <h3 className="text-2xl font-bold text-white group-hover:text-cyber-green transition-colors">
                     {project.title}
                   </h3>
                   <div className="flex gap-4">
                     <a 
                       href={project.github} 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="text-gray-400 hover:text-white transition-colors"
                     >
                       <FaGithub size={24} />
                     </a>
                     {/* Placeholder link if live demo exists, currently just GitHub */}
                   </div>
                 </div>

                 <p className="text-gray-300 mb-6 leading-relaxed">
                   {project.description}
                 </p>

                 <div className="flex flex-wrap gap-2 mt-auto">
                   {project.tech.map((t) => (
                     <span key={t} className="text-xs font-mono text-cyber-green">
                       {t}
                     </span>
                   ))}
                 </div>
               </div>
             </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Projects;
