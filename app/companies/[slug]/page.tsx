import Link from "next/link";
import { companies } from "@/data/companies";

export default async function CompanyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const company = companies.find(
    (item) => item.id === slug
  );

  if (!company) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">
            Company Not Found
          </h1>

          <Link
            href="/companies"
            className="text-purple-400 hover:text-purple-300"
          >
            ← Back to Companies
          </Link>
        </div>
      </main>
    );
  }

  const relatedCompanies = companies
    .filter((c) => c.id !== company.id)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">

        {/* Back Button */}
        <Link
          href="/companies"
          className="text-zinc-400 hover:text-white transition"
        >
          ← Back to Companies
        </Link>

        {/* Hero */}
        <div className="mt-10 flex items-center gap-6">
          <div className="text-7xl">
            {company.logo}
          </div>

          <div>
            <h1 className="text-5xl font-bold">
              {company.name}
            </h1>

            <p className="text-purple-400 text-lg mt-2">
              {company.category}
            </p>
          </div>
        </div>

        {/* Overview */}
        <div className="mt-10 bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
          <h2 className="text-2xl font-semibold mb-4">
            Overview
          </h2>

          <p className="text-zinc-300 leading-relaxed">
            {company.description}
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
            <p className="text-zinc-500 text-sm">
              Founded
            </p>

            <p className="text-3xl font-bold mt-2">
              {company.founded}
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
            <p className="text-zinc-500 text-sm">
              Employees
            </p>

            <p className="text-3xl font-bold mt-2">
              {company.employees}
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
            <p className="text-zinc-500 text-sm">
              Headquarters
            </p>

            <p className="text-xl font-bold mt-2">
              {company.headquarters}
            </p>
          </div>

        </div>

        {/* Tags */}
        <div className="mt-12">
          <h2 className="text-2xl font-semibold mb-5">
            Tags
          </h2>

          <div className="flex flex-wrap gap-3">
            {company.tags.map((tag) => (
              <span
                key={tag}
                className="
                  px-4 py-2
                  rounded-full
                  bg-purple-600/20
                  border border-purple-500/30
                  text-purple-300
                "
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Website */}
        <div className="mt-10">
          <a
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-block
              px-6 py-3
              rounded-xl
              bg-purple-600
              hover:bg-purple-500
              transition
            "
          >
            Visit Website
          </a>
        </div>

        {/* Related Companies */}
        <div className="mt-16">
          <h2 className="text-2xl font-semibold mb-6">
            Related Companies
          </h2>

          <div className="grid md:grid-cols-3 gap-4">

            {relatedCompanies.map((related) => (
              <Link
                key={related.id}
                href={`/companies/${related.id}`}
                className="
                  bg-zinc-900
                  border
                  border-zinc-800
                  rounded-xl
                  p-5
                  hover:border-purple-500
                  transition
                "
              >
                <div className="text-4xl">
                  {related.logo}
                </div>

                <h3 className="font-semibold mt-3">
                  {related.name}
                </h3>

                <p className="text-zinc-400 text-sm mt-1">
                  {related.category}
                </p>
              </Link>
            ))}

          </div>
        </div>

      </div>
    </main>
  );
}