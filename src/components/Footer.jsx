import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { Link } from 'react-scroll';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const githubUrl = 'https://github.com/wayne-yang7021';
  const linkedinUrl = 'https://linkedin.com/in/wayne-yang7021';
  const emailAddress = 'Wayne.yang7021@gmail.com';

  return (
    <footer className="relative z-10 border-t border-white/10 bg-dark-bg/80 backdrop-blur-lg pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          
          <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-6 md:mb-0">
            <Link to="hero" smooth={true} duration={500} className="cursor-pointer tracking-wider">
              TWY
            </Link>
          </div>

          <div className="flex space-x-6">
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="text-medium-text hover:text-white hover:-translate-y-1 transition-all duration-300" aria-label="GitHub">
              <Github size={24} />
            </a>
            <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-medium-text hover:text-primary hover:-translate-y-1 transition-all duration-300" aria-label="LinkedIn">
              <Linkedin size={24} />
            </a>
            <a href={`mailto:${emailAddress}`} className="text-medium-text hover:text-secondary hover:-translate-y-1 transition-all duration-300" aria-label="Email">
              <Mail size={24} />
            </a>
          </div>
          
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-medium-text mb-4 md:mb-0">
            &copy; {currentYear} Tung Wei Yang. All rights reserved.
          </p>
          <p className="text-xs text-light-text/50 flex items-center">
            Designed & Built with <Heart size={12} className="text-rose-500 mx-1 animate-pulse" /> using React & Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
