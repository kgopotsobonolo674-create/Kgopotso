import { useState } from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Background } from './components/Background';
import { Contact } from './components/Contact';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = 5;

  const handleNextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white">
      <div className="relative">
        {/* Page Content */}
        <div className="transition-opacity duration-500">
          {currentPage === 0 && <Hero />}
          {currentPage === 1 && <About />}
          {currentPage === 2 && <Projects />}
          {currentPage === 3 && <Background />}
          {currentPage === 4 && <Contact />}
        </div>

        {/* Page Indicator */}
        <div className="fixed bottom-8 right-8 text-sm">
          Page | {String(currentPage + 1).padStart(2, '0')}
        </div>

        {/* Navigation Arrows */}
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex gap-4">
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 0}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages - 1}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            aria-label="Next page"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Page Dots */}
        <div className="fixed bottom-8 left-8 flex gap-2">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                currentPage === index ? 'bg-white w-8' : 'bg-white/30'
              }`}
              aria-label={`Go to page ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}