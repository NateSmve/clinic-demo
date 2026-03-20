import Link from "next/link";
import { services, providers } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-50 via-white to-blue-50">
        <div className="max-w-6xl mx-auto px-6 py-24 md:py-36">
          <p className="text-teal-600 text-sm font-semibold tracking-widest uppercase mb-4">
            Clearview Medical
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6 max-w-3xl">
            Compassionate care for the whole family
          </h1>
          <p className="text-lg text-gray-600 max-w-xl mb-10">
            From routine check-ups to chronic disease management, our
            experienced providers deliver personalized, patient-centered care you
            can trust.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="px-6 py-3 rounded-lg bg-teal-600 text-white font-semibold hover:bg-teal-500 transition-colors"
            >
              Request an Appointment
            </Link>
            <Link
              href="/services"
              className="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 font-semibold hover:border-gray-400 hover:text-gray-900 transition-colors"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-teal-600 text-sm font-semibold tracking-widest uppercase mb-2">
            Services
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            How We Can Help
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 6).map((s) => (
            <div
              key={s.id}
              className="rounded-xl border border-gray-200 bg-white p-6 hover:shadow-md transition-shadow"
            >
              <span className="text-3xl mb-3 block" role="img" aria-hidden="true">
                {s.icon}
              </span>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{s.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/services"
            className="text-sm text-teal-600 hover:text-teal-500 font-medium transition-colors"
          >
            View all services &rarr;
          </Link>
        </div>
      </section>

      {/* Providers Preview */}
      <section className="bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <p className="text-teal-600 text-sm font-semibold tracking-widest uppercase mb-2">
              Our Team
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Meet Our Providers
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {providers.map((p) => (
              <Link
                key={p.id}
                href={`/providers/${p.slug}`}
                className="group rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className={`h-40 bg-gradient-to-br ${p.gradient}`} />
                <div className="p-4">
                  <h3 className="text-base font-bold text-gray-900 group-hover:text-teal-600 transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-xs text-gray-500">{p.title}</p>
                  <p className="text-sm text-teal-600 mt-1">{p.specialty}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="rounded-2xl bg-teal-600 p-10 md:p-16 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to schedule your visit?
          </h2>
          <p className="text-teal-100 max-w-md mx-auto mb-8">
            New and existing patients can request an appointment online. We
            accept most major insurance plans.
          </p>
          <Link
            href="/contact"
            className="inline-flex px-6 py-3 rounded-lg bg-white text-teal-700 font-semibold hover:bg-teal-50 transition-colors"
          >
            Request an Appointment
          </Link>
        </div>
      </section>
    </>
  );
}
