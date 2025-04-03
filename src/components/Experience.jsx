import React from 'react';
import { Briefcase, Calendar } from 'lucide-react'; // Icons

const Experience = () => {
  // Experience data from resume
  const experienceData = [
    {
      role: "Frontend Developer",
      organization: "PDOGS (Programming Grading System) Update Project",
      duration: "June 2023 - Sep 2023",
      description: [
        "Refactored the programming submission and grading website for over 300 users at National Taiwan University.",
        "Utilized Typescript, TailwindCSS, and Next.js framework to rebuild the original React-based website, enhancing future modifications and manageability."
      ],
      location: "National Taiwan University"
    },
    {
      role: "Chief Organizer",
      organization: "Information Management Night (Annual grand performance)",
      duration: "Feb 2024 - June 2024",
      description: [
        "Developed leadership skills by organizing a performance attended by an audience of over 400 people.",
        "Provided a stage for over 50 students to perform, enhancing the department's reputation."
      ],
      location: "National Taiwan University"
    },
    // Add more experiences if needed
  ];

  return (
    <section id="experience" className="py-16 md:py-24 bg-light-bg animated-section">
      <div className="container mx-auto px-6">
        <h2 className="section-heading">Experience</h2>
        <div className="max-w-4xl mx-auto space-y-10">
          {/* Map through experience data */}
          {experienceData.map((exp, index) => (
            <div key={index} className="card flex flex-col md:flex-row gap-6">
              {/* Icon and Vertical Line (optional visual element) */}
              <div className="flex-shrink-0 flex flex-col items-center md:w-24">
                 <div className="bg-primary text-white rounded-full p-3 mb-2 shadow-md">
                    <Briefcase size={24} />
                 </div>
                 {/* Optional: Add a vertical line connecting experiences if desired */}
                 {/* {index < experienceData.length - 1 && <div className="w-px h-full bg-gray-300 mt-2"></div>} */}
              </div>

              {/* Details */}
              <div className="flex-grow">
                <h3 className="text-xl font-semibold text-dark-text mb-1">{exp.role}</h3>
                <p className="text-md font-medium text-primary mb-2">{exp.organization}</p>
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <Calendar size={14} className="mr-1.5" />
                  <span>{exp.duration}</span>
                  <span className="mx-2">|</span>
                  <span>{exp.location}</span>
                </div>
                <ul className="list-disc list-outside pl-5 space-y-1 text-gray-600 text-sm">
                  {exp.description.map((point, pointIndex) => (
                    <li key={pointIndex}>{point}</li>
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

export default Experience;
