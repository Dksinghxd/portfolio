import Section from "../components/Section";

const Achievements = () => {
    const list = [
        "Hands-on cybersecurity lab development",
        "Practical experience with security tools",
        "Hackathon participation and collaborative problem solving",
        "Continuous learning in cloud security & automation"
    ];

  return (
    <Section id="achievements">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3">
          <span className="text-cyber-green">04.</span> Achievements
        </h2>

        <div className="glass p-8 rounded-xl border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyber-green/5 rounded-full blur-3xl -z-10 transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

            <ul className="space-y-4">
                {list.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-lg text-gray-300">
                        <span className="text-cyber-green mt-1">▹</span>
                        <span className="hover:text-white transition-colors cursor-default">{item}</span>
                    </li>
                ))}
            </ul>
        </div>
      </div>
    </Section>
  );
};

export default Achievements;
