import React from 'react';
import { PenTool, Sparkles } from 'lucide-react';

const Articles = () => {
  const hasArticles = false;

  return (
    <section id="articles" className="py-24 relative z-10">
      <div className="container mx-auto px-6 text-center">
        <h2 className="section-heading animated-section">Articles & Thoughts</h2>

        {hasArticles ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Articles will go here */}
          </div>
        ) : (
          <div className="max-w-2xl mx-auto text-center animated-section glass rounded-3xl p-12 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-100 transition-opacity duration-700">
              <Sparkles size={100} className="text-primary/30" />
            </div>
            
            <div className="bg-dark-bg/50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/10 group-hover:border-primary/50 transition-colors duration-500 shadow-[0_0_30px_rgba(56,189,248,0.2)]">
              <PenTool size={40} className="text-primary group-hover:scale-110 transition-transform duration-500" />
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-4">Drafting Ideas...</h3>
            <p className="text-medium-text text-lg mb-2">
              I'm planning to share insights, tutorials, and my journey here soon.
            </p>
            <p className="text-sm text-light-text/60">
              Stay tuned for technical deep dives and personal thoughts.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Articles;
