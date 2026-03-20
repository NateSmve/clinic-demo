import type { Metadata } from "next";
import Link from "next/link";
import { buildMeta } from "@/lib/seo";
import { services } from "@/lib/data";

export const metadata: Metadata = buildMeta({
  title: "Services",
  description:
    "Clearview Medical offers primary care, pediatrics, preventive health, women's health, chronic disease management, and mental health services.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <p className="text-teal-600 text-sm font-semibold tracking-widest uppercase mb-2">
          Services
        </p>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
          What We Offer
        </h1>
        <p className="text-gray-600 max-w-lg mx-auto">
          Our team provides comprehensive care across a range of specialties —
          all under one roof.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {services.map((s) => (
          <div
            key={s.id}
            className="rounded-xl border border-gray-200 bg-white p-8 hover:shadow-md transition-shadow"
          >
            <span className="text-4xl mb-4 block" role="img" aria-hidden="true">
              {s.icon}
            </span>
            <h2 className="text-xl font-bold text-gray-900 mb-3">{s.title}</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              {s.description}
            </p>
          </div>
        ))}
      </div>

      <div className="text-center mt-16 p-10 rounded-2xl border border-gray-200 bg-white">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Need an appointment?
        </h2>
        <p className="text-gray-600 text-sm mb-6 max-w-md mx-auto">
          We welcome new patients. Fill out our request form and we&apos;ll
          contact you to confirm your visit.
        </p>
        <Link
          href="/contact"
          className="inline-flex px-6 py-3 rounded-lg bg-teal-600 text-white font-semibold hover:bg-teal-500 transition-colors"
        >
          Request an Appointment
        </Link>
      </div>
    </div>
  );
}
