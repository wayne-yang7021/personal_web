import React from 'react';
import { BookOpen, GraduationCap } from 'lucide-react';

const About = () => {
  const profileText = `
    Senior at NTU majoring in Information Management, with experience in AI and full-stack development. Currently
    exploring computer vision and interested in combining technology with management to create practical solutions.
    Excited to further develop these skills and learn from the academic and innovative environment at ZHAW SML.
  `;

  const education = {
    university: "National Taiwan University",
    degree: "B.S. in Information Management",
    duration: "June 2022 – June 2026",
    courses: "Web Development, Machine Learning, Computer Vision, Cloud Native Development",
    ta_title: "Teaching Assistant: Programming Design (IM1003, C++)",
    ta_desc: "Led tutorial sessions, assisted students with debugging and coding assignments, and helped develop test cases and grade submissions."
  };

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <h2 className="section-heading animated-section">About Me</h2>
        
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Left: Intro */}
          <div className="card animated-section">
            <div className="flex items-center mb-6">
              <div className="p-3 bg-primary/20 rounded-lg text-primary mr-4">
                <BookOpen size={28} />
              </div>
              <h3 className="text-2xl font-bold text-white">Profile</h3>
            </div>
            <div className="space-y-4 text-medium-text">
              {profileText.trim().split('\n').map((paragraph, index) => (
                <p key={index} className="text-lg leading-relaxed">{paragraph.trim()}</p>
              ))}
            </div>
          </div>

          {/* Right: Education & Highlights */}
          <div className="space-y-8 animated-section" style={{ transitionDelay: '200ms' }}>
            <div className="card border-primary/20 bg-gradient-to-br from-dark-card to-primary/5">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-primary/20 rounded-lg text-primary mr-4">
                  <GraduationCap size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white">Education</h3>
              </div>
              
              <div className="relative pl-6 border-l-2 border-primary/30 py-2">
                <div className="absolute w-3 h-3 bg-primary rounded-full -left-[7px] top-4 shadow-[0_0_10px_rgba(56,189,248,0.8)]"></div>
                <h4 className="text-xl font-semibold text-white mb-1">{education.university}</h4>
                <p className="text-primary font-medium mb-2">{education.degree}</p>
                <p className="text-sm text-medium-text mb-4 bg-white/5 inline-block px-3 py-1 rounded-full">{education.duration}</p>
                
                <div className="mt-4 mb-4">
                  <h5 className="text-sm font-semibold text-white/80 mb-2 uppercase tracking-wider">Courses Taken</h5>
                  <div className="flex flex-wrap gap-2">
                    {education.courses.split(', ').map((course, i) => (
                      <span key={i} className="text-xs font-medium px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-light-text">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 border-t border-white/10 pt-4">
                  <h5 className="text-sm font-semibold text-white/80 mb-2">{education.ta_title}</h5>
                  <p className="text-sm text-medium-text leading-relaxed">
                    {education.ta_desc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
