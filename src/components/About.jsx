import React from 'react';

const About = () => {
  // Extracted from resume profile section
  const profileText = `
    I am a junior at NTU majoring in Information Management, with a strong foundation in data analysis, full-stack
    development, business management, and team organization. As a motivated and proactive learner, I actively seek
    opportunities and challenges to grow. Both my academic background and practical experience have enhanced my
    ability to handle complex projects, sharpening my technical expertise and problem-solving skills. With a
    collaborative mindset and a strong sense of dedication, I am eager to contribute meaningfully to team success and
    help achieve shared goals.
  `;

  const education = {
    university: "National Taiwan University",
    degree: "BS in Information Management",
    duration: "June 2022 - June 2026",
    courses: "Web Development, Machine Learning, Data Structure, Algorithm, Business Management"
  };

  return (
    <section id="about" className="py-16 md:py-24 bg-white animated-section">
      <div className="container mx-auto px-6">
        <h2 className="section-heading">About Me</h2>
        <div className="max-w-4xl mx-auto text-center text-gray-700 space-y-6">
          {/* Split profile text into paragraphs for better readability */}
          {profileText.trim().split('\n').map((paragraph, index) => (
            <p key={index} className="text-lg leading-relaxed">{paragraph.trim()}</p>
          ))}
        </div>

        {/* Education Section */}
        <div className="mt-12 pt-8 border-t border-gray-200 max-w-3xl mx-auto">
          <h3 className="text-2xl font-semibold text-primary mb-6 text-center">Education</h3>
          <div className="bg-blue-50 p-6 rounded-lg shadow-sm text-center md:text-left">
            <p className="text-xl font-semibold text-dark-text">{education.university}</p>
            <p className="text-lg text-gray-800">{education.degree}</p>
            <p className="text-md text-gray-600 mb-2">{education.duration}</p>
            <p className="text-md text-gray-600">
              <span className="font-medium">Key Courses:</span> {education.courses}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
