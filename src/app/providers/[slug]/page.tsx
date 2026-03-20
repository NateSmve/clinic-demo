import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { providers, getProvider } from "@/lib/data";
import { buildMeta } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return providers.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const provider = getProvider(slug);
  if (!provider) return {};
  return buildMeta({
    title: provider.name,
    description: `${provider.name}, ${provider.title} — ${provider.specialty} at Clearview Medical.`,
    path: `/providers/${slug}`,
  });
}

export default async function ProviderDetailPage({ params }: Props) {
  const { slug } = await params;
  const provider = getProvider(slug);
  if (!provider) notFound();

  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <Link
        href="/providers"
        className="text-sm text-gray-500 hover:text-teal-600 transition-colors mb-8 inline-flex items-center gap-1"
      >
        &larr; All Providers
      </Link>

      <div className="mt-6 grid md:grid-cols-3 gap-10">
        <div className="md:col-span-1">
          <div className={`rounded-2xl h-64 bg-gradient-to-br ${provider.gradient}`} />
        </div>

        <div className="md:col-span-2">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-1">
            {provider.name}
          </h1>
          <p className="text-gray-500 mb-1">{provider.title}</p>
          <p className="text-teal-600 font-semibold mb-6">{provider.specialty}</p>

          <h2 className="text-lg font-bold text-gray-900 mb-3">About</h2>
          <p className="text-gray-600 leading-relaxed mb-8">{provider.bio}</p>

          <h2 className="text-lg font-bold text-gray-900 mb-3">Education &amp; Training</h2>
          <p className="text-gray-500 text-sm mb-8">
            [PLACEHOLDER] Education and training details would be listed here in
            a real site.
          </p>

          <Link
            href="/contact"
            className="inline-flex px-6 py-3 rounded-lg bg-teal-600 text-white font-semibold hover:bg-teal-500 transition-colors"
          >
            Request an Appointment
          </Link>
        </div>
      </div>
    </div>
  );
}
