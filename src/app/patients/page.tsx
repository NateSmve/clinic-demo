import type { Metadata } from "next";
import Link from "next/link";
import { buildMeta } from "@/lib/seo";
import { patientResources } from "@/lib/data";

export const metadata: Metadata = buildMeta({
  title: "Patient Resources",
  description:
    "Patient resources at Clearview Medical — new patient information, portal access, insurance details, and FAQs.",
  path: "/patients",
});

export default function PatientsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <p className="text-teal-600 text-sm font-semibold tracking-widest uppercase mb-2">
          Resources
        </p>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
          Patient Resources
        </h1>
        <p className="text-gray-600 max-w-lg mx-auto">
          Everything you need to know before, during, and after your visit.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {patientResources.map((r) => (
          <div
            key={r.title}
            className="rounded-xl border border-gray-200 bg-white p-8 hover:shadow-md transition-shadow"
          >
            <h2 className="text-lg font-bold text-gray-900 mb-3">{r.title}</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              {r.description}
            </p>
          </div>
        ))}
      </div>

      {/* Office Hours */}
      <div className="rounded-2xl border border-gray-200 bg-white p-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Office Hours
        </h2>
        <div className="max-w-sm mx-auto space-y-3">
          {[
            { day: "Monday – Friday", hours: "8:00 AM – 5:00 PM" },
            { day: "Saturday", hours: "9:00 AM – 1:00 PM" },
            { day: "Sunday", hours: "Closed" },
          ].map((h) => (
            <div
              key={h.day}
              className="flex justify-between text-sm border-b border-gray-100 pb-3"
            >
              <span className="text-gray-700 font-medium">{h.day}</span>
              <span className="text-gray-500">{h.hours}</span>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-gray-400 mt-4">
          [PLACEHOLDER] These are example hours for demo purposes.
        </p>
      </div>

      <div className="text-center mt-12">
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
