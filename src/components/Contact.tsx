export function Contact() {
  return (
    <div className="min-h-screen flex items-center justify-center px-8 py-16">
      <div className="max-w-6xl w-full">
        <h2 className="text-white text-center mb-20">
          Contact me
        </h2>

        <div className="grid md:grid-cols-3 gap-16">
          {/* Address */}
          <div>
            <h3 className="text-white mb-8">Address</h3>
            <div className="text-white/80 leading-relaxed">
              <p>1588 Madia  Street</p>
              <p>Tshongeni Section Katlehong</p>
              <p>1431</p>
            </div>
          </div>

          {/* Email */}
          <div>
            <h3 className="text-white mb-8">Email</h3>
            <a 
              href="mailto:kgopotsobonolo647@fmail.com"
              className="text-white/80 hover:text-white transition-colors"
            >
              kgopotsobonolo647@fmail.com
            </a>
          </div>

          {/* Phone */}
          <div>
            <h3 className="text-white mb-8">Phone</h3>
            <a 
              href="tel:0846764864"
              className="text-white/80 hover:text-white transition-colors"
            >
              0846764864
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
