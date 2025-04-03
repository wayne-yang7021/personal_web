import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react'; // Icons

const Contact = () => {
  // Contact details from resume
  const contactInfo = {
    email: "Wayne.yang7021@gmail.com",
    phone: "0984328248",
    location: "Taipei, Taiwan",
    github: "https://github.com/wayne-yang7021",
    linkedin: "https://linkedin.com/in/wayne-yang7021" // Assuming same username
  };

  // NOTE: This form doesn't actually send emails without a backend or service (like Formspree, Netlify Forms, etc.)
  // It's primarily for design purposes in this static setup.
  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Thank you for your message! (Note: This is a demo form)");
    // In a real application, you would handle form submission here
    // (e.g., send data to an API endpoint or email service)
    event.target.reset(); // Clear the form
  };


  return (
    <section id="contact" className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-indigo-100 animated-section">
      <div className="container mx-auto px-6">
        <h2 className="section-heading">Get In Touch</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Left Side: Contact Info */}
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Feel free to reach out!
            </p>
            <div className="space-y-4">
              <a href={`mailto:${contactInfo.email}`} className="flex items-center text-gray-800 hover:text-primary transition duration-300 group">
                <Mail size={20} className="mr-3 text-primary group-hover:animate-pulse" />
                <span>{contactInfo.email}</span>
              </a>
              {/* Only include phone if you're comfortable sharing it publicly */}
              {contactInfo.phone && (
                <a href={`tel:${contactInfo.phone}`} className="flex items-center text-gray-800 hover:text-primary transition duration-300 group">
                  <Phone size={20} className="mr-3 text-primary group-hover:animate-pulse" />
                  <span>{contactInfo.phone}</span>
                </a>
              )}
              <div className="flex items-center text-gray-800">
                <MapPin size={20} className="mr-3 text-primary" />
                <span>{contactInfo.location}</span>
              </div>
            </div>
             {/* Social Links */}
            <div className="flex space-x-4 pt-4">
                <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary transition duration-300" aria-label="GitHub">
                <Github size={24} />
                </a>
                <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary transition duration-300" aria-label="LinkedIn">
                <Linkedin size={24} />
                </a>
            </div>
          </div>

          {/* Right Side: Contact Form (Visual Only) */}
          <form onSubmit={handleSubmit} className="space-y-5">
             <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input type="text" id="name" name="name" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary transition duration-200" placeholder="Your Name" />
             </div>
             <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" id="email" name="email" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary transition duration-200" placeholder="your.email@example.com" />
             </div>
             <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea id="message" name="message" rows="4" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary transition duration-200" placeholder="How can I help?"></textarea>
             </div>
             <button
                type="submit"
                className="w-full bg-primary hover:bg-blue-800 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition duration-300"
              >
                Send Message (Demo)
              </button>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;
