import Section from "../components/Section";

const Certificates = () => {
    const certs = [
        { name: "Build Generative AI Apps and Solutions with No-Code Tools", issuer: "Infosys", link: "/certificates/gen-ai.pdf" },
        { name: "ChatGPT-4 Prompt Engineering", issuer: "Infosys", link: "/certificates/chatgpt.pdf" }
    ];

  return (
    <Section id="certificates">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3">
          <span className="text-cyber-green">05.</span> Certifications
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certs.map((cert, i) => (
                <div key={i} className="glass p-6 rounded-lg border border-white/10 hover:border-cyber-green/50 transition-all group">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyber-green transition-colors">{cert.name}</h3>
                    <p className="text-gray-400 mb-4">{cert.issuer}</p>
                    <a 
                        href={cert.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-block text-sm border border-cyber-green text-cyber-green px-4 py-2 rounded hover:bg-cyber-green hover:text-black transition-all font-medium"
                    >
                        View Certificate
                    </a>
                </div>
            ))}
        </div>
      </div>
    </Section>
  );
};

export default Certificates;
