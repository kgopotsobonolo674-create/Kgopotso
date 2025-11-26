import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  return (
    <div className="min-h-screen flex items-center justify-center px-8 py-16">
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-16 items-center">
        {/* Left Side - Text Content */}
        <div className="flex flex-col">
          <h2 className="text-white mb-8">
            Who is Kgopotso ?
          </h2>
          
          <p className="text-white/70 leading-relaxed mb-12">
            I'm Kgopotso, a passionate and results-driven UX/UI Designer dedicated to creating intuitive, accessible, and delightful digital experiences. My approach is rooted in human-centered design principles, combining deep user research with functional aesthetics to solve complex problems. I thrive on translating user needs and business goals into effective design solutions, specializing in prototyping, usability testing, and visual design systems.
          </p>

          <div className="grid sm:grid-cols-2 gap-8">
            

            <div>
              <h3 className="text-white mb-4">About Portfolio</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                My portfolio is a showcase of the end-to-end design process—from initial discovery and research to high-fidelity final prototypes. Each project highlights a real-world problem I addressed and the measurable impact the design had on user engagement or business metrics. You'll find detailed case studies demonstrating my expertise in user research, iterative testing, and my ability to create scalable design solutions using tools like Figma
              </p>
            </div>
          </div>
        </div>

        {/* Right Side - Image */}
        <div>
          <ImageWithFallback
            src="https://ik.imagekit.io/99gdwfbkso/507bf65c-4189-4df1-aa08-13a03b1f0c33%20(1)%20(1).jpg"
            alt="Interior architecture"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </div>
  );
}