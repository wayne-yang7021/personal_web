import React from 'react';
import { Github, ExternalLink } from 'lucide-react'; // Icons

const Projects = () => {
  // Project data from resume
  const projectsData = [
    {
      title: "IMAZON - E-commerce Website",
      description: "Developed an E-commerce platform inspired by Amazon, featuring product browsing, shopping cart management, and user authentication. Implemented a responsive and user-friendly interface.",
      tools: ["Typescript", "Tailwind CSS", "PostgreSQL", "Next.js", "Github"],
      githubLink: "https://github.com/IMAZON",
      liveLink: null // Add live demo link if available
    },
    {
      title: "Generative AI Energy Management System",
      description: "Developed a generative AI chatbot with AWS services (Bedrock, Lambda) to assist ADVENTECH in detecting and managing electricity usage for buildings.",
      tools: ["Python", "Streamlit", "AWS Bedrock", "AWS Lambda"],
      githubLink: "https://github.com/HACKATHON",
      liveLink: null
    },
    {
      title: "Hate-Speech-Classification Platform",
      description: "Developed a machine learning platform (LinearSVC, Naive Bayes) to classify and analyze hate speech in text, enhancing online community safety. Designed an interactive web interface.",
      tools: ["Python", "Flask", "Scikit-learn", "HTML/CSS"],
      githubLink: "https://github.com/Hate_Speech",
      liveLink: null
    },
    // Add more projects if needed
  ];

  return (
    <section id="projects" className="py-16 md:py-24 bg-white animated-section">
      <div className="container mx-auto px-6">
        <h2 className="section-heading">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Map through project data */}
          {projectsData.map((project, index) => (
            <div key={index} className="card flex flex-col justify-between">
              <div> {/* Content wrapper */}
                <h3 className="text-xl font-semibold text-primary mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{project.description}</p>
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-dark-text mb-2">Tools Used:</h4>
                  <ul className="flex flex-wrap gap-2">
                    {project.tools.map((tool, toolIndex) => (
                      <li
                        key={toolIndex}
                        className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Links */}
              <div className="mt-auto pt-4 border-t border-gray-100 flex space-x-4">
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-primary transition duration-300 inline-flex items-center text-sm"
                    aria-label={`GitHub repository for ${project.title}`}
                  >
                    <Github size={18} className="mr-1" /> GitHub
                  </a>
                )}
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-primary transition duration-300 inline-flex items-center text-sm"
                    aria-label={`Live demo of ${project.title}`}
                  >
                    <ExternalLink size={18} className="mr-1" /> Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
