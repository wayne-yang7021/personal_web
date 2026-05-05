import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const experienceData = [
    {
      role: "HR Tech Intern",
      organization: "HTC",
      duration: "July 2025 – May 2026",
      description: [
        "Built and deployed a full-stack automated retrieval system on Microsoft Azure, cutting manual data search time by 50 percents.",
        "Led Python training program for HR staff, trained 30+ non-technical colleagues and enabled them to perform data analysis independently."
      ],
      location: "Taipei, Taiwan"
    },
    {
      role: "Research Student",
      organization: "CHLab, National Taiwan University",
      duration: "Jan 2025 – Dec 2025",
      description: [
        "Developed a visual product placement pipeline using object detection, depth estimation (MiDaS), VLM-based reasoning, and a diffusion model to generate structured scene representations and predict optimal insertion points based on context, occlusion, and lighting."
      ],
      location: "Taipei, Taiwan"
    },
    {
      role: "Software Engineering Intern",
      organization: "ASJade Technology",
      duration: "Jan 2025 – Jun 2025",
      description: [
        "Developed a full-stack LLM-powered AI assistant for EV charging station management, enabling real-time natural language queries across 100+ sites and reducing system monitoring time by 30%.",
        "Demonstrated solution at Computex / E-Mobility Taiwan / ACT Expo, engaging 250+ visitors, and supporting technical Q&A and communicating system design to industry partners."
      ],
      location: "Taipei, Taiwan"
    }
  ];

  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <h2 className="section-heading animated-section">Experience</h2>
        
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical line timeline */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-transparent -ml-px hidden md:block"></div>
          
          <div className="space-y-12">
            {experienceData.map((exp, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} animated-section`}>
                
                {/* Timeline Dot */}
                <div className="hidden md:flex absolute left-1/2 -ml-3 w-6 h-6 rounded-full bg-dark-bg border-4 border-primary z-10 items-center justify-center shadow-[0_0_15px_rgba(56,189,248,0.5)]">
                  <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
                </div>

                {/* Content Card */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pl-10' : 'md:pr-10'}`}>
                  <div className="card hover:scale-[1.02] transition-transform duration-300">
                    <h3 className="text-xl font-bold text-white mb-2">{exp.role}</h3>
                    <p className="text-primary font-medium mb-4">{exp.organization}</p>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center text-xs text-medium-text mb-4 space-y-2 sm:space-y-0">
                      <div className="flex items-center mr-4">
                        <Calendar size={14} className="mr-1.5 text-secondary" />
                        <span>{exp.duration}</span>
                      </div>
                    </div>
                    
                    <ul className="space-y-2 text-sm text-light-text/80">
                      {exp.description.map((point, pointIndex) => (
                        <li key={pointIndex} className="flex items-start">
                          <span className="text-primary mr-2 mt-1">▹</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
