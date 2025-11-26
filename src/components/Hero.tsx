import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <div className="min-h-screen flex items-center justify-center px-8 py-16">
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side - Image and Name */}
        <div className="flex flex-col">
          <div className="mb-6">
            <p className="text-white/90">Kgopotso Mapetshoana UX/UI</p>
            <p className="text-white/90">designer</p>
          </div>
          <div className="relative">
            <ImageWithFallback
              src="https://ik.imagekit.io/99gdwfbkso/58b6afbe-198d-4c15-adb9-f1d0efbb7198.jpg"
              alt="Kgopotso Mapetshoana"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        {/* Right Side - Title and Description */}
        <div className="flex flex-col justify-center">
          <h1 className="text-white mb-8">
            My Design Portfolio
          </h1>
          <p className="text-white/70 leading-relaxed">
            A UX/UI designer named Kgopotso likely believes that effective design is fundamentally human-centered, prioritizing deep empathy for the user's needs, motivations, and pain points above all else. They believe that design serves as a powerful problem-solving tool for translating complex business goals and technical constraints into simple, intuitive, and accessible digital experiences. Furthermore, Kgopotso trusts in a data-driven and iterative process, advocating that designs must be continuously tested, validated, and refined with real users to ensure the final product is both highly usable and visually consistent, ultimately driving measurable positive impact for the user and the business.
          </p>
        </div>
      </div>
    </div>
  );
}