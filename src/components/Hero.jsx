import React, { useState } from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { Github, Linkedin, Mail, Download, ChevronDown, User } from 'lucide-react';

const Hero = () => {
  // Put the files in public/ and set these to e.g. '/profile.jpg' and '/resume.pdf'.
  // While null, a neutral portrait is shown and the resume button is hidden.
  const profilePicUrl = null;
  const resumeUrl = null;
  const githubUrl = 'https://github.com/wayne-yang7021';
  const linkedinUrl = 'https://linkedin.com/in/wayne-yang7021';
  const emailAddress = 'Wayne.yang7021@gmail.com';
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 relative">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between z-10">
        <div className="md:w-3/5 mb-12 md:mb-0 text-center md:text-left animated-section">
          <div className="inline-block px-4 py-2 rounded-full glass text-primary text-sm font-semibold mb-6">
            👋 Welcome to my portfolio
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight leading-tight">
            Hi, I'm <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-400 to-secondary">
              Tung Wei Yang
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-light-text mb-4 font-light">
            Senior at NTU majoring in Information Management
          </p>
          <p className="text-lg text-medium-text mb-10 max-w-2xl mx-auto md:mx-0 leading-relaxed">
            With experience in AI and full-stack development. Currently exploring computer vision and interested in combining technology with management to create practical solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center md:justify-start items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12">
            <ScrollLink
              to="contact"
              smooth={true}
              duration={500}
              offset={-70}
              className="bg-primary hover:bg-primary-hover text-dark-bg font-bold py-3 px-8 rounded-full shadow-[0_0_20px_rgba(56,189,248,0.4)] hover:shadow-[0_0_30px_rgba(56,189,248,0.6)] transition-all duration-300 cursor-pointer w-full sm:w-auto"
            >
              Get In Touch
            </ScrollLink>
            {resumeUrl && (
              <a
                href={resumeUrl}
                download="Tung_Wei_Yang_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="glass hover:bg-white/10 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 inline-flex items-center justify-center w-full sm:w-auto"
              >
                <Download size={20} className="mr-2" />
                Resume
              </a>
            )}
          </div>

          <div className="flex justify-center md:justify-start space-x-6">
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="text-medium-text hover:text-white hover:-translate-y-1 transition-all duration-300 bg-white/5 p-3 rounded-full hover:bg-white/10 shadow-lg" aria-label="GitHub">
              <Github size={24} />
            </a>
            <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-medium-text hover:text-primary hover:-translate-y-1 transition-all duration-300 bg-white/5 p-3 rounded-full hover:bg-white/10 shadow-lg" aria-label="LinkedIn">
              <Linkedin size={24} />
            </a>
            <a href={`mailto:${emailAddress}`} className="text-medium-text hover:text-white hover:-translate-y-1 transition-all duration-300 bg-white/5 p-3 rounded-full hover:bg-white/10 shadow-lg" aria-label="Email">
              <Mail size={24} />
            </a>
          </div>
        </div>

        <div className="md:w-2/5 flex justify-center animated-section" style={{ transitionDelay: '200ms' }}>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-full blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
            {profilePicUrl && !photoFailed ? (
              <img
                src={profilePicUrl}
                alt="Tung Wei Yang"
                className="relative rounded-full w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-cover border-2 border-white/20 shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]"
                onError={() => setPhotoFailed(true)}
              />
            ) : (
              <div
                aria-hidden="true"
                className="relative rounded-full w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 flex items-center justify-center bg-slate-800 text-medium-text border-2 border-white/20 shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]"
              >
                <User className="w-1/2 h-1/2" strokeWidth={1} />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ScrollLink to="about" smooth={true} duration={500} offset={-70} className="cursor-pointer text-medium-text hover:text-primary transition-colors">
          <ChevronDown size={32} />
        </ScrollLink>
      </div>
    </section>
  );
};

export default Hero;
