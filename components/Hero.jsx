"use client";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="pt-32 pb-24 text-center bg-white">
            <div className="max-w-3xl mx-auto px-6">

                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl font-bold text-gray-900 leading-tight mb-6"
                >
                    Upgrade Workflow Kamu dengan <span className="text-gray-500">Solusi Modern</span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-lg text-gray-600 mb-8"
                >
                    Bangun alur kerja efisien, cepat, dan terstruktur menggunakan tools berteknologi tinggi.
                </motion.p>

                {/* Button */}
                <motion.a
                    href="#"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="inline-block px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition"
                >
                    Mulai Sekarang
                </motion.a>
            </div>
        </section>
    );
}
