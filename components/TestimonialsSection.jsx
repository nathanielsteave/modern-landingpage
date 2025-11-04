"use client";
import MotionSection from "./MotionSection";

const testimonials = [
  {
    name: "Dimas Pratama",
    role: "Founder AgroTech",
    quote:
      "Sistem ini membantu kami meningkatkan efisiensi operasional secara signifikan. Interface-nya simpel dan mudah digunakan.",
    avatar: "https://i.pravatar.cc/100?img=12",
  },
  {
    name: "Sarah Annisa",
    role: "Business Owner",
    quote:
      "Layanan terbaik yang pernah saya gunakan. Sangat direkomendasikan bagi bisnis yang ingin naik level.",
    avatar: "https://i.pravatar.cc/100?img=3",
  },
  {
    name: "Reza Mahendra",
    role: "Product Manager",
    quote:
      "Fitur-fitur yang disediakan sangat relevan dan membantu kami dalam pengambilan keputusan strategis.",
    avatar: "https://i.pravatar.cc/100?img=28",
  },
];

export default function TestimonialsSection() {
  return (
    <MotionSection>
      <section id="testimonials" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Apa Kata Mereka
          </h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            Pendapat dari pengguna yang telah merasakan manfaatnya.
          </p>

          {/* Slider */}
          <div className="overflow-x-auto snap-x flex gap-6 px-4 pb-4 scrollbar-none">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="min-w-[300px] md:min-w-[380px] snap-center bg-white border border-gray-200 shadow-sm rounded-2xl p-8 flex flex-col items-center text-center hover:shadow-lg transition"
              >
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-16 h-16 rounded-full object-cover mb-4"
                />
                <p classname="text-gray-700 italic mb-4">“{t.quote}”</p>
                <h3 className="text-lg font-semibold text-gray-900">{t.name}</h3>
                <p className="text-sm text-gray-500">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MotionSection>
  );
}
