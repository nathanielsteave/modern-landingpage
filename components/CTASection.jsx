"use client";
import MotionSection from "./MotionSection";

export default function CTASection() {
  return (
    <MotionSection>
      <section className="py-20 bg-indigo-600 text-white text-center px-6">
        <h2 className="text-3xl md:text-4xl font-semibold mb-4">
          Siap Meningkatkan Efisiensi Pertanian Anda?
        </h2>

        <p className="text-lg opacity-90 mb-10 max-w-2xl mx-auto leading-relaxed">
          Optimasi penjadwalan tanam dan panen berbasis <span className="font-semibold">Genetic Algorithm</span> 
          dapat membantu meningkatkan produktivitas, menekan biaya, dan memaksimalkan hasil.
        </p>

        <a
          href="#contact"
          className="inline-block bg-white text-indigo-600 font-semibold py-3 px-8 rounded-full shadow transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
        >
          Konsultasi Gratis Sekarang
        </a>
      </section>
    </MotionSection>
  );
}
