import React from 'react';

const Articles = () => {
  // Set to true once there is an article to show, and add
  // { to: 'articles', label: 'Articles' } to navLinks in Header.jsx.
  const hasArticles = false;

  if (!hasArticles) return null;

  return (
    <section id="articles" className="py-24 relative z-10">
      <div className="container mx-auto px-6 text-center">
        <h2 className="section-heading animated-section">Articles & Thoughts</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Articles will go here */}
        </div>
      </div>
    </section>
  );
};

export default Articles;
