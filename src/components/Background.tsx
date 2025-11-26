export function Background() {
  return (
    <div className="min-h-screen flex items-center justify-center px-8 py-16">
      <div className="max-w-6xl w-full">
        <h2 className="text-white text-center mb-20">
          My background
        </h2>

        <div className="grid md:grid-cols-3 gap-16">
          {/* Certifications */}
          <div>
            <h3 className="text-white mb-8">Certifications</h3>
            <div className="space-y-4">
              <p className="text-white/80">Adobe Photoshop</p>
              <p className="text-white/80">Adobe Illustrator</p>
              <p className="text-white/80">CPUX-F</p>
              <p className="text-white/80">CPUX-M</p>
              <p className="text-white/80">Microsoft Powerpoint</p>
              <p className="text-white/80">System Development</p>
              <p className="text-white/80">Barchelor of Business in Administration</p>
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-white mb-8">Education</h3>
            <div className="space-y-4">
              <p className="text-white/80">Alafang high shool</p>
              <p className="text-white/80">Maharish International University</p>
            </div>
          </div>

          {/* Work Experience */}
          <div>
            <h3 className="text-white mb-8">Work Experience</h3>
            <div className="space-y-4">
              <p className="text-white/80">Teacher's Assistance</p>
              <p className="text-white/80">Assisstant  Administrator</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
