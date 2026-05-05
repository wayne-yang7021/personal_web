import React from 'react';
import { Code, Database, Wrench, Languages, Award } from 'lucide-react';

const Skills = () => {
  const skillsData = {
    technical: {
      title: "Programming & Tools",
      icon: <Code size={28} className="text-primary group-hover:animate-pulse" />,
      items: ["Python", "C++", "TypeScript", "JavaScript", "React", "Docker", "PostgreSQL"],
      color: "from-blue-500/20 to-cyan-500/20"
    },
    aiCloud: {
      title: "AI & Cloud",
      icon: <Database size={28} className="text-secondary group-hover:animate-pulse" />,
      items: ["LLM", "AWS (Bedrock, Lambda)", "GCP", "Azure"],
      color: "from-indigo-500/20 to-purple-500/20"
    },
    softSkills: {
        title: "Soft Skills",
        icon: <Wrench size={28} className="text-emerald-400 group-hover:animate-pulse" />,
        items: ["Strong English communication", "Problem solving", "Team collaboration", "Ownership mindset"],
        color: "from-emerald-500/20 to-teal-500/20"
    },
    certifications: {
      title: "Certification",
      icon: <Award size={28} className="text-amber-400 group-hover:animate-pulse" />,
      items: ["Fundamentals and Practice of Deep Learning (NVIDIA)"],
      color: "from-amber-500/20 to-orange-500/20"
    }
  };

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <h2 className="section-heading animated-section">Skills Arsenal</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {Object.values(skillsData).map((category, index) => (
            <div 
              key={index} 
              className="card group animated-section flex flex-col h-full"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${category.color} opacity-50 group-hover:opacity-100 transition-opacity`}></div>
              
              <div className="flex items-center mb-6">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 shadow-inner mr-4 group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-white tracking-wide">{category.title}</h3>
              </div>
              
              <ul className="flex flex-wrap gap-2.5 mt-auto">
                {category.items.map((skill, skillIndex) => (
                  <li
                    key={skillIndex}
                    className="bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/50 text-light-text text-sm font-medium px-4 py-1.5 rounded-lg transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
