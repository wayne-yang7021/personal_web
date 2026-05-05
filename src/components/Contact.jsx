import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react';

const Contact = () => {
  const contactInfo = {
    email: "Wayne.yang7021@gmail.com",
    phone: "0984328248",
    location: "Taipei, Taiwan",
    github: "https://github.com/wayne-yang7021",
    linkedin: "https://linkedin.com/in/wayne-yang7021"
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Thank you for your message! (Note: This is a demo form)");
    event.target.reset();
  };

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <h2 className="section-heading animated-section">Let's Connect</h2>
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: Contact Info */}
          <div className="space-y-8 animated-section">
            <h3 className="text-3xl font-bold text-white mb-6">Get In Touch</h3>
            <p className="text-lg text-medium-text leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div className="space-y-6 pt-4">
              <a href={`mailto:${contactInfo.email}`} className="flex items-center p-4 glass rounded-xl hover:bg-white/10 transition-colors group">
                <div className="bg-primary/20 p-3 rounded-lg mr-4 group-hover:scale-110 transition-transform">
                  <Mail size={24} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm text-medium-text mb-1">Email</p>
                  <p className="text-white font-medium">{contactInfo.email}</p>
                </div>
              </a>
              
              {contactInfo.phone && (
                <a href={`tel:${contactInfo.phone}`} className="flex items-center p-4 glass rounded-xl hover:bg-white/10 transition-colors group">
                  <div className="bg-secondary/20 p-3 rounded-lg mr-4 group-hover:scale-110 transition-transform">
                    <Phone size={24} className="text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm text-medium-text mb-1">Phone</p>
                    <p className="text-white font-medium">{contactInfo.phone}</p>
                  </div>
                </a>
              )}
              
              <div className="flex items-center p-4 glass rounded-xl">
                <div className="bg-emerald-500/20 p-3 rounded-lg mr-4">
                  <MapPin size={24} className="text-emerald-400" />
                </div>
                <div>
                  <p className="text-sm text-medium-text mb-1">Location</p>
                  <p className="text-white font-medium">{contactInfo.location}</p>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-4 pt-6">
              <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" className="bg-white/5 p-4 rounded-full text-light-text hover:text-white hover:bg-primary/20 hover:scale-110 transition-all shadow-lg" aria-label="GitHub">
                <Github size={24} />
              </a>
              <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="bg-white/5 p-4 rounded-full text-light-text hover:text-white hover:bg-secondary/20 hover:scale-110 transition-all shadow-lg" aria-label="LinkedIn">
                <Linkedin size={24} />
              </a>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="animated-section" style={{ transitionDelay: '200ms' }}>
            <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl space-y-6">
              <h3 className="text-2xl font-bold text-white mb-6">Send me a message</h3>
              
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-medium-text mb-2">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  required 
                  className="w-full bg-dark-bg/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder-gray-600" 
                  placeholder="John Doe" 
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-medium-text mb-2">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  required 
                  className="w-full bg-dark-bg/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder-gray-600" 
                  placeholder="john@example.com" 
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-medium-text mb-2">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="5" 
                  required 
                  className="w-full bg-dark-bg/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder-gray-600 resize-none" 
                  placeholder="How can I help you?"
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary-hover hover:to-indigo-500 text-white font-bold py-4 px-6 rounded-lg shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:shadow-[0_0_30px_rgba(56,189,248,0.5)] transition-all duration-300 flex items-center justify-center space-x-2 group"
              >
                <span>Send Message</span>
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
