import { X, ExternalLink } from 'lucide-react';

interface ProjectDetailProps {
  project: {
    id: number;
    title: string;
    image: string;
    brief: string;
    problemStatement: string;
    userNeeds: string[];
    struggles: string[];
    proposedSolutions: string[];
    designProcess: string[];
    prototypeLink?: string;
  };
  onClose: () => void;
}

export function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 overflow-y-auto">
      <div className="min-h-screen px-8 py-16 flex items-center justify-center">
        <div className="bg-[#1a1a1a] border border-white/10 rounded-lg max-w-4xl w-full relative">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="p-8 md:p-12">
            {/* Project Title */}
            <div className="flex items-start justify-between mb-8 gap-4">
              <h2 className="text-white">{project.title}</h2>
              {project.prototypeLink && (
                <a
                  href="https://www.figma.com/design/ftRIKUoi7yAQiDXKhFFnjH/TheAchedemy-New-File?node-id=10-578&m=dev&t=oys3F3AYgl6jwmWc-1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg transition-all text-white whitespace-nowrap"
                >
                  <ExternalLink className="w-4 h-4" />
                  View Prototype
                </a>
              )}
            </div>

            {/* Project Image */}
            <div className="mb-12 rounded-lg overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 object-cover"
              />
            </div>

            {/* Project Brief */}
            <section className="mb-10">
              <h3 className="text-white mb-4">Project Brief</h3>
              <p className="text-white/70 leading-relaxed">{project.brief}</p>
            </section>

            {/* Problem Statement */}
            <section className="mb-10">
              <h3 className="text-white mb-4">Problem Statement</h3>
              <p className="text-white/70 leading-relaxed">{project.problemStatement}</p>
            </section>

            {/* User Needs */}
            <section className="mb-10">
              <h3 className="text-white mb-4">User Needs</h3>
              <ul className="space-y-3">
                {project.userNeeds.map((need, index) => (
                  <li key={index} className="text-white/70 leading-relaxed flex items-start">
                    <span className="text-white/40 mr-3">•</span>
                    <span>{need}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Struggles */}
            <section className="mb-10">
              <h3 className="text-white mb-4">Struggles</h3>
              <ul className="space-y-3">
                {project.struggles.map((struggle, index) => (
                  <li key={index} className="text-white/70 leading-relaxed flex items-start">
                    <span className="text-white/40 mr-3">•</span>
                    <span>{struggle}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Proposed Solutions */}
            <section className="mb-10">
              <h3 className="text-white mb-4">Proposed Solutions</h3>
              <ul className="space-y-3">
                {project.proposedSolutions.map((solution, index) => (
                  <li key={index} className="text-white/70 leading-relaxed flex items-start">
                    <span className="text-white/40 mr-3">•</span>
                    <span>{solution}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Design Thinking Process */}
            <section>
              <h3 className="text-white mb-4">Design Thinking Process</h3>
              <ul className="space-y-3">
                {project.designProcess.map((step, index) => (
                  <li key={index} className="text-white/70 leading-relaxed flex items-start">
                    <span className="text-white/40 mr-3">{index + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}