"use client";
import MotionSection from "./MotionSection";

export default function PricingSection() {
  const plans = [
    {
      name: "Starter",
      price: "Rp 29.000",
      desc: "Cocok untuk pemula yang ingin mulai menggunakan sistem modern.",
      features: [
        "Akses Dashboard",
        "Backup Mingguan",
        "Support via Email"
      ],
      highlighted: false,
    },
    {
      name: "Pro",
      price: "Rp 79.000",
      desc: "Rekomendasi terbaik untuk kebutuhan profesional.",
      features: [
        "Semua fitur Starter",
        "Akses Analytics Lanjutan",
        "Prioritas Support",
        "Integrasi Pihak Ketiga"
      ],
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Hubungi Kami",
      desc: "Solusi custom untuk skala besar & kebutuhan khusus.",
      features: [
        "Semua fitur Pro",
        "Support 24/7",
        "Customized Workflow",
        "Pelatihan Tim"
      ],
      highlighted: false,
    },
  ];

  return (
    <MotionSection>
      <section id="pricing" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Paket Harga yang Fleksibel
          </h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            Pilih paket sesuai dengan kebutuhan kamu. Upgrade kapan saja.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`rounded-2xl border p-8 shadow-sm transition hover:shadow-lg ${
                  plan.highlighted ? "border-blue-600 shadow-md scale-105" : "border-gray-200"
                }`}
              >
                {plan.highlighted && (
                  <div className="text-xs font-semibold bg-blue-600 text-white px-3 py-1 rounded-full inline-block mb-4">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-semibold mb-2">{plan.name}</h3>
                <p className="text-gray-700 mb-6">{plan.desc}</p>
                <p className="text-4xl font-bold mb-6">{plan.price}</p>

                <ul className="text-gray-600 text-sm space-y-2 mb-8">
                  {plan.features.map((feat, idx) => (
                    <li key={idx}>• {feat}</li>
                  ))}
                </ul>

                <a
                  href="#"
                  className={`block w-full text-center py-3 rounded-lg font-medium ${
                    plan.highlighted
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  Pilih Paket
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MotionSection>
  );
}
