import React from 'react';
import { PenTool } from 'lucide-react'; // Icon

const Articles = () => {
  // This is a placeholder section. Replace with actual articles when available.
  const hasArticles = false; // Set to true when you add articles

  return (
    <section id="articles" className="py-16 md:py-24 bg-white animated-section">
      <div className="container mx-auto px-6 text-center">
        <h2 className="section-heading">Articles & Writings</h2>

        {hasArticles ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Example Article Card Structure (Repeat for each article) */}
            <div className="card text-left">
              <img src="https://placehold.co/600x400/E2E8F0/1F2937?text=Article+Image" alt="Article Thumbnail" className="rounded-t-lg mb-4 w-full h-48 object-cover" />
              <div className="p-1"> {/* Reduce padding if card already has it */}
                  <h3 className="text-lg font-semibold text-primary mb-2">Article Title Placeholder</h3>
                  <p className="text-gray-600 text-sm mb-3">A brief snippet or summary of the article goes here...</p>
                  <span className="text-xs text-gray-400 block mb-3">Published on: Jan 1, 2025</span>
                  <a href="#" className="text-primary hover:underline text-sm font-medium">Read More &rarr;</a>
              </div>
            </div>
            {/* Add more article cards here */}
          </div>
        ) : (
          // Placeholder message when no articles are present
          <div className="max-w-2xl mx-auto text-center text-gray-600">
             <PenTool size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-lg">
              I'm planning to share insights and articles here soon. Stay tuned!
            </p>
            <p className="mt-2 text-sm">
              In the meantime, feel free to check out my projects or get in touch.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Articles;
