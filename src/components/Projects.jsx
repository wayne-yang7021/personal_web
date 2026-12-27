import React from 'react';
import { Github, ExternalLink, FolderGit2 } from 'lucide-react';

const Projects = () => {
  const projectsData = [
    {
      title: "NativeCloud-HR",
      description: "Scalable Access & Attendance System. Developed an HR system for TSMC that tracks clock-in/out events of 1000+ employees in real time using Kafka message queues for reliable log streaming. Implemented RESTful APIs with role-based access control, containerized the service with Docker, and deployed on GCP for scalability and maintainability.",
      tools: ["Go", "Kafka", "PostgreSQL", "RESTful APIs", "Docker", "GCP"],
      githubLink: "https://github.com/NativeCloud-HR",
      liveLink: null,
      color: "from-blue-500/10 to-cyan-500/10",
      accent: "text-cyan-400"
    },
    {
      title: "IMAZON - E-commerce Website",
      description: "Developed an E-commerce platform inspired by Amazon, featuring product browsing, shopping cart management, and user authentication. Implemented a responsive and user-friendly interface.",
      tools: ["TypeScript", "Tailwind CSS", "PostgreSQL", "Next.js", "GitHub"],
      githubLink: null,
      liveLink: null,
      color: "from-amber-500/10 to-orange-500/10",
      accent: "text-amber-400"
    },
    {
      title: "Generative AI Energy Management System",
      description: "Developed a generative AI chatbot with AWS services (Bedrock, Lambda) to assist ADVENTECH in detecting and managing electricity usage for buildings.",
      tools: ["Python", "Streamlit", "AWS Bedrock", "AWS Lambda"],
      githubLink: null,
      liveLink: null,
      color: "from-emerald-500/10 to-teal-500/10",
      accent: "text-emerald-400"
    },
    {
      title: "Hate-Speech-Classification Platform",
      description: "Developed a machine learning platform (LinearSVC, Naive Bayes) to classify and analyze hate speech in text, enhancing online community safety. Designed an interactive web interface.",
      tools: ["Python", "Flask", "Scikit-learn", "HTML/CSS"],
      githubLink: null,
      liveLink: null,
      color: "from-indigo-500/10 to-purple-500/10",
      accent: "text-indigo-400"
    }
  ];

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <h2 className="section-heading animated-section">Featured Projects</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projectsData.map((project, index) => (
            <div 
              key={index} 
              className={`card group animated-section flex flex-col bg-gradient-to-br ${project.color}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:-translate-y-1 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] transition-all duration-300">
                  <FolderGit2 size={28} className={project.accent} />
                </div>
                <div className="flex space-x-3">
                  {project.githubLink && (
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="text-medium-text hover:text-white transition-colors" aria-label="GitHub">
                      <Github size={22} />
                    </a>
                  )}
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="text-medium-text hover:text-white transition-colors" aria-label="Live Demo">
                      <ExternalLink size={22} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
              <p className="text-medium-text mb-8 text-sm leading-relaxed flex-grow">{project.description}</p>
              
              <div className="mt-auto pt-6 border-t border-white/10">
                <ul className="flex flex-wrap gap-2">
                  {project.tools.map((tool, toolIndex) => (
                    <li
                      key={toolIndex}
                      className="text-xs font-mono text-light-text bg-black/20 px-2 py-1 rounded border border-white/5"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
