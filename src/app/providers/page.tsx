import type { Metadata } from "next";
import Link from "next/link";
import { buildMeta } from "@/lib/seo";
import { providers } from "@/lib/data";

export const metadata: Metadata = buildMeta({
  title: "Our Providers",
  description:
    "Meet the experienced physicians and providers at Clearview Medical — dedicated to your health and well-being.",
  path: "/providers",
});

export default function ProvidersPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <p className="text-teal-600 text-sm font-semibold tracking-widest uppercase mb-2">
          Our Team
        </p>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
          Meet Our Providers
        </h1>
        <p className="text-gray-600 max-w-lg mx-auto">
          Our board-certified providers bring years of experience and a genuine
          commitment to patient care.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-8">
        {providers.map((p) => (
          <Link
            key={p.id}
            href={`/providers/${p.slug}`}
            className="group rounded-xl border border-gray-200 bg-white overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className={`h-48 bg-gradient-to-br ${p.gradient}`} />
            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-900 group-hover:text-teal-600 transition-colors">
                {p.name}
              </h2>
              <p className="text-sm text-gray-500">{p.title}</p>
              <p className="text-teal-600 font-medium mt-1">{p.specialty}</p>
              <p className="text-gray-600 text-sm mt-3 leading-relaxed">
                {p.bio}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
