import React from 'react';
// Import icons from lucide-react - Replaced 'Tool' with 'Wrench'
import { Code, Database, Wrench, Terminal, Languages } from 'lucide-react';

const Skills = () => {
  // Skills data categorized
  const skillsData = {
    technical: {
      title: "Programming & Databases",
      icon: <Code size={24} className="text-primary" />, // Icon for technical skills
      items: ["C++", "Python", "Typescript", "JavaScript", "HTML", "Swift", "SQL", "PostgreSQL"]
    },
    frameworks: {
      title: "Frameworks & Tools",
      // Use the imported Wrench icon here
      icon: <Wrench size={24} className="text-primary" />,
      items: ["Next.js", "React", "Tailwind CSS", "Flask", "Streamlit", "Scikit-learn", "Jupyter Notebook", "Github", "VSCode", "pgAdmin", "XCode", "AWS (Bedrock, Lambda)"]
    },
    languages: {
        title: "Languages",
        icon: <Languages size={24} className="text-primary" />, // Icon for languages
        items: ["Mandarin (Native)", "English (Fluent - TOEFL iBT: 94)"]
    },
    // Example of adding another category (e.g., Soft Skills)
    // softSkills: {
    //   title: "Professional Skills",
    //   icon: <Users size={24} className="text-primary"/>, // Make sure to import Users if uncommented
    //   items: ["Team Collaboration", "Problem Solving", "Leadership", "Project Management", "Communication"]
    // }
  };

  return (
    // Section container with padding and background color, marked for animation
    <section id="skills" className="py-16 md:py-24 bg-light-bg animated-section">
      <div className="container mx-auto px-6">
        {/* Section heading */}
        <h2 className="section-heading">Skills</h2>
        {/* Grid layout for skill categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Map through each skill category in skillsData */}
          {Object.values(skillsData).map((category, index) => (
            // Card for each skill category
            <div key={index} className="card bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              {/* Category title with icon */}
              <div className="flex items-center mb-4">
                {category.icon} {/* Display the category icon */}
                <h3 className="text-xl font-semibold text-dark-text ml-3">{category.title}</h3>
              </div>
              {/* List of skills within the category */}
              <ul className="flex flex-wrap gap-2">
                {/* Map through each skill item in the category */}
                {category.items.map((skill, skillIndex) => (
                  // Individual skill tag
                  <li
                    key={skillIndex}
                    className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full"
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
