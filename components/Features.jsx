"use client";
import MotionSection from "./MotionSection";

export default function Features() {
  return (
    <MotionSection>
      <section className="bg-white max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
            Powerful Features, Simple Design
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Designed with clarity and performance in mind, so your users stay focused on what matters.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {/* Feature 1 */}
          <div className="group cursor-pointer">
            <div className="w-12 h-12 rounded-lg bg-gray-900 text-white flex items-center justify-center text-xl mb-4 transition-transform duration-200 group-hover:scale-110">
              ⚡
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-black transition-colors">
              Fast Performance
            </h3>
            <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors">
              Optimized page load and lightning fast interaction to ensure seamless user experience.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="group cursor-pointer">
            <div className="w-12 h-12 rounded-lg bg-gray-900 text-white flex items-center justify-center text-xl mb-4 transition-transform duration-200 group-hover:scale-110">
              🎨
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-black transition-colors">
              Clean Aesthetic
            </h3>
            <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors">
              A minimal and modern design language that boosts visual clarity and brand trust.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="group cursor-pointer">
            <div className="w-12 h-12 rounded-lg bg-gray-900 text-white flex items-center justify-center text-xl mb-4 transition-transform duration-200 group-hover:scale-110">
              🔒
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-black transition-colors">
              Secure Infrastructure
            </h3>
            <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors">
              Built with robust security best practices to protect user data and maintain trust.
            </p>
          </div>
        </div>
      </section>
    </MotionSection>
  );
}
