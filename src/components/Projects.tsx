import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ProjectDetail } from './ProjectDetail';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: 'Academica SSP-Student Portal',
      image: 'https://images.unsplash.com/photo-1763718432504-7716caff6e99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwcG9ydGFsJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc2NDA2NzY2OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      position: 'top-left',
      prototypeLink: 'https://www.figma.com/proto/your-prototype-link-1',
      brief: 'Redesign of the student portal for Academica SSP to improve user experience and streamline academic management processes. The goal was to create an intuitive interface that supports students in managing their courses, grades, schedules, and communications.',
      problemStatement: 'Students struggled with a cluttered interface that made it difficult to find important information quickly. The existing portal had poor navigation, outdated design, and lacked mobile responsiveness, leading to frustration and decreased engagement.',
      userNeeds: [
        'Quick access to grades and course materials',
        'Clear schedule visualization',
        'Easy communication with instructors',
        'Mobile-friendly interface',
        'Simplified registration process'
      ],
      struggles: [
        'Complex navigation structure with too many nested menus',
        'Inconsistent design patterns across different sections',
        'Slow loading times for essential features',
        'Lack of personalization and customization options'
      ],
      proposedSolutions: [
        'Implement a dashboard-first approach with key information at a glance',
        'Create a unified design system for consistency',
        'Optimize performance with lazy loading and caching',
        'Add customizable widgets for personalized experience',
        'Design with mobile-first principles'
      ],
      designProcess: [
        'Empathize: Conducted interviews with 30+ students to understand pain points',
        'Define: Created user personas and mapped out user journeys',
        'Ideate: Sketched multiple interface concepts and navigation structures',
        'Prototype: Built high-fidelity prototypes in Figma with interactive elements',
        'Test: Ran usability tests with students and iterated based on feedback'
      ]
    },
    {
      id: 2,
      title: 'Kael bag-Website',
      image: 'https://ik.imagekit.io/99gdwfbkso/Bag%20Categories.png',
      position: 'top-right',
      prototypeLink: 'https://www.figma.com/proto/your-prototype-link-2',
      brief: 'E-commerce website design for Kael, a luxury bag brand focusing on minimalist aesthetics and premium craftsmanship. The project aimed to create an elegant online shopping experience that reflects the brand\'s high-end positioning.',
      problemStatement: 'The brand had no online presence and was losing potential customers to competitors with established e-commerce platforms. There was a need to translate the luxury in-store experience into a digital format.',
      userNeeds: [
        'High-quality product imagery to appreciate details',
        'Smooth and secure checkout process',
        'Product filtering by style, color, and price',
        'Detailed product specifications and materials',
        'Easy access to customer service'
      ],
      struggles: [
        'Balancing minimalist design with necessary e-commerce functionality',
        'Ensuring fast loading times while maintaining high-quality images',
        'Creating trust and credibility without physical product interaction',
        'Differentiating from other luxury bag brands online'
      ],
      proposedSolutions: [
        'Implement a clean, gallery-style product display with zoom functionality',
        'Use storytelling to communicate brand values and craftsmanship',
        'Add 360-degree product views and detailed close-up shots',
        'Integrate customer reviews and testimonials prominently',
        'Create a seamless, one-page checkout experience'
      ],
      designProcess: [
        'Research: Analyzed competitor websites and luxury e-commerce best practices',
        'Brand alignment: Worked closely with brand team to define visual language',
        'Information architecture: Structured product categories and navigation flow',
        'Visual design: Created mood boards and high-fidelity mockups',
        'Development handoff: Prepared detailed design specifications and asset library'
      ]
    },
    {
      id: 3,
      title: 'Indi Guild by Lit finder- Mobile App',
      image: 'https://ik.imagekit.io/99gdwfbkso/Landing%20Page%20(1).png',
      position: 'bottom-right',
      prototypeLink: 'https://www.figma.com/proto/your-prototype-link-3',
      brief: 'Mobile app design for Indi Guild, a platform connecting independent creators with potential collaborators and clients. The app needed to facilitate discovery, networking, and project management for creative professionals.',
      problemStatement: 'Independent creators struggled to find collaborators and showcase their work effectively. Existing platforms were either too general or too niche, lacking features specifically tailored to creative project collaboration.',
      userNeeds: [
        'Portfolio showcase with various media types',
        'Discovery features to find collaborators with specific skills',
        'In-app messaging and project management tools',
        'Transparent pricing and contract management',
        'Community features for networking and feedback'
      ],
      struggles: [
        'Balancing professional networking with creative community building',
        'Managing complex user flows for different creator types',
        'Ensuring privacy while promoting discoverability',
        'Creating an onboarding process that captures relevant information without overwhelming users'
      ],
      proposedSolutions: [
        'Designed a card-based discovery interface similar to modern dating apps',
        'Created customizable portfolio templates for different creative disciplines',
        'Implemented skill-based matching algorithms',
        'Added collaborative project boards with task management',
        'Built community spaces organized by creative interests'
      ],
      designProcess: [
        'User research: Interviewed freelance designers, artists, and writers about collaboration challenges',
        'Competitive analysis: Evaluated existing freelance and networking platforms',
        'Wireframing: Created low-fidelity wireframes for core user flows',
        'Prototyping: Built interactive prototypes for user testing',
        'Iteration: Refined interface based on user feedback across three testing rounds'
      ]
    },
    {
      id: 4,
      title: 'The Achedemy_',
      image: 'https://ik.imagekit.io/99gdwfbkso/Home%201.png?updatedAt=1764061271620',
      position: 'bottom-center',
      prototypeLink: 'https://www.figma.com/proto/your-prototype-link-4',
      brief: 'Online learning platform design for The Achedemy, focused on providing accessible education with interactive learning experiences. The platform needed to support various content types including videos, quizzes, assignments, and live sessions.',
      problemStatement: 'Traditional online learning platforms felt impersonal and had low engagement rates. Students often felt isolated and struggled to stay motivated throughout their courses, leading to high dropout rates.',
      userNeeds: [
        'Engaging and interactive learning materials',
        'Progress tracking and achievement systems',
        'Peer interaction and discussion forums',
        'Flexible learning paths that adapt to individual pace',
        'Mobile access for learning on the go'
      ],
      struggles: [
        'Maintaining student engagement over long courses',
        'Providing adequate support without overwhelming instructors',
        'Creating inclusive experiences for diverse learning styles',
        'Balancing feature richness with interface simplicity'
      ],
      proposedSolutions: [
        'Gamification elements including badges, streaks, and leaderboards',
        'AI-powered learning assistant for instant help',
        'Social learning features with study groups and peer reviews',
        'Adaptive learning paths based on performance and preferences',
        'Microlearning modules for bite-sized content consumption'
      ],
      designProcess: [
        'Discovery: Conducted surveys with students and educators about online learning challenges',
        'Define problem: Created problem statements focused on engagement and retention',
        'Ideation workshops: Facilitated design thinking sessions with stakeholders',
        'Prototype development: Built interactive prototypes with key learning flows',
        'User testing: Tested with students across different age groups and refined design',
        'Design system creation: Developed comprehensive UI component library'
      ]
    }
  ];

  const selectedProjectData = projects.find(p => p.id === selectedProject);

  return (
    <>
      <div className="min-h-screen flex items-center justify-center px-8 py-16">
        <div className="max-w-7xl w-full">
          <h2 className="text-white text-center mb-16">
            My Projects
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project.id)}
                className="group relative cursor-pointer overflow-hidden rounded-lg bg-[#2a2a2a] hover:bg-[#333] transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-white">{project.title}</h3>
                  <p className="text-white/50 text-sm mt-2">Click to view details</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedProjectData && (
        <ProjectDetail
          project={selectedProjectData}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}