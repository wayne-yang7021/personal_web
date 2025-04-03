import React from 'react';
import { Link as ScrollLink } from 'react-scroll'; // Use alias to avoid conflict
import { Github, Linkedin, Mail, Download } from 'lucide-react'; // Icons

const Hero = () => {
  // Placeholder image URL - replace with your actual photo path
  const profilePicUrl = 'https://placehold.co/400x400/1F2937/E5E7EB?text=Your+Photo'; // Darker placeholder
  // Link to your resume PDF in the public folder
  const resumeUrl = '/resume.pdf';
  // Your social/contact links
  const githubUrl = 'https://github.com/wayne-yang7021';
  const linkedinUrl = 'https://linkedin.com/in/wayne-yang7021'; // Assuming LinkedIn username is the same
  const emailAddress = 'Wayne.yang7021@gmail.com';

  return (
    // Use a dark gradient background for the hero section
    <section id="hero" className="bg-gradient-to-br from-dark-bg via-gray-800 to-dark-card py-20 md:py-32">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center text-center md:text-left">
        {/* Left Side: Text Content */}
        <div className="md:w-2/3 md:pr-12 mb-10 md:mb-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {/* Heading uses primary accent color */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-4">
            Hi, I'm Tung Wei Yang
          </h1>
          {/* Main text uses light text color */}
          <p className="text-lg md:text-xl text-light-text mb-6">
            Information Management Student at NTU | Full-Stack Developer | Data Enthusiast
          </p>
          {/* Secondary text uses medium text color */}
          <p className="text-md text-medium-text mb-8">
            Passionate about building innovative web solutions and leveraging data to solve complex problems. Based in Taipei, Taiwan.
          </p>
          {/* Icons use medium text color, hover to light text */}
          <div className="flex justify-center md:justify-start space-x-4 mb-8">
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="text-medium-text hover:text-primary transition duration-300" aria-label="GitHub">
              <Github size={28} />
            </a>
            <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-medium-text hover:text-primary transition duration-300" aria-label="LinkedIn">
              <Linkedin size={28} />
            </a>
            <a href={`mailto:${emailAddress}`} className="text-medium-text hover:text-primary transition duration-300" aria-label="Email">
              <Mail size={28} />
            </a>
          </div>
          <div className="flex flex-col sm:flex-row justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
             {/* Buttons adjusted for dark theme */}
            <ScrollLink
              to="contact"
              smooth={true}
              duration={500}
              offset={-70} // Adjust offset for fixed header
              className="bg-primary hover:bg-sky-400 text-dark-bg font-semibold py-3 px-6 rounded-lg shadow-md transition duration-300 cursor-pointer inline-block text-center" // Primary button
            >
              Get In Touch
            </ScrollLink>
            <a
              href={resumeUrl}
              download="Tung_Wei_Yang_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary hover:bg-indigo-500 text-light-text font-semibold py-3 px-6 rounded-lg shadow-md transition duration-300 inline-flex items-center justify-center" // Secondary button
            >
              <Download size={20} className="mr-2" />
              Download Resume
            </a>
          </div>
        </div>

        {/* Right Side: Profile Picture */}
        <div className="md:w-1/3 flex justify-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <img
            src={profilePicUrl}
            alt="Tung Wei Yang"
            // Add a subtle border matching card background
            className="rounded-full w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-cover shadow-xl border-4 border-dark-card"
            onError={(e) => { e.target.onerror = null; e.target.src='https://placehold.co/400x400/1F2937/E5E7EB?text=Photo+Error'; }}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
