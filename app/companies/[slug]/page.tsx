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
          <h1 className="text-5xl font-bold mb-4">
            Company Not Found
          </h1>

          <Link
            href="/companies"
            className="text-purple-400 hover:text-purple-300"
          >
            Back to Companies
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
      {/* HERO */}
      <section className="border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 py-20">

          <div className="text-sm text-zinc-500 mb-8">
            <Link
              href="/companies"
              className="hover:text-white transition"
            >
              Companies
            </Link>

            <span className="mx-2">/</span>

            <span className="text-zinc-300">
              {company.name}
            </span>
          </div>

          <div className="flex flex-col lg:flex-row items-start justify-between gap-10">

            <div className="flex items-center gap-6">

              <div
                className="
                  w-24
                  h-24
                  rounded-3xl
                  bg-gradient-to-br
                  from-violet-600
                  to-purple-800
                  flex
                  items-center
                  justify-center
                  text-5xl
                  shadow-lg
                  shadow-purple-500/20
                "
              >
                {company.logo}
              </div>

              <div>

                <span
                  className="
                    inline-flex
                    px-4
                    py-1.5
                    rounded-full
                    text-sm
                    bg-purple-500/10
                    border
                    border-purple-500/30
                    text-purple-300
                    mb-4
                  "
                >
                  {company.category}
                </span>

                <h1 className="text-5xl md:text-6xl font-bold">
                  {company.name}
                </h1>

                <p className="text-zinc-400 mt-4 max-w-2xl">
                  {company.description}
                </p>

              </div>

            </div>

            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="
                px-7
                py-4
                rounded-2xl
                bg-gradient-to-r
                from-violet-600
                to-purple-600
                hover:from-violet-500
                hover:to-purple-500
                transition
                font-medium
                shadow-lg
                shadow-purple-500/20
              "
            >
              Visit Website →
            </a>

          </div>

        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* STATS */}

        <div className="grid md:grid-cols-4 gap-6 mb-14">

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
            <p className="text-zinc-500 text-sm mb-2">
              Founded
            </p>

            <p className="text-3xl font-bold">
              {company.founded}
            </p>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
            <p className="text-zinc-500 text-sm mb-2">
              Employees
            </p>

            <p className="text-3xl font-bold">
              {company.employees}
            </p>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
            <p className="text-zinc-500 text-sm mb-2">
              Headquarters
            </p>

            <p className="text-lg font-semibold">
              {company.headquarters}
            </p>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
            <p className="text-zinc-500 text-sm mb-2">
              Category
            </p>

            <p className="text-lg font-semibold">
              {company.category}
            </p>
          </div>

        </div>

        {/* OVERVIEW */}

        <div
          className="
            bg-zinc-950
            border
            border-zinc-800
            rounded-3xl
            p-8
            mb-14
          "
        >
          <h2 className="text-2xl font-bold mb-5">
            Overview
          </h2>

          <p className="text-zinc-400 leading-8">
            {company.description}
          </p>
        </div>

        {/* TAGS */}

        <div className="mb-16">

          <h2 className="text-2xl font-bold mb-6">
            Technologies & Tags
          </h2>

          <div className="flex flex-wrap gap-3">

            {company.tags.map((tag) => (
              <span
                key={tag}
                className="
                  px-4
                  py-2
                  rounded-full
                  bg-zinc-950
                  border
                  border-zinc-800
                  text-zinc-300
                  hover:border-purple-500
                  hover:text-white
                  transition
                "
              >
                {tag}
              </span>
            ))}

          </div>

        </div>

        {/* RELATED */}

        <div>

          <h2 className="text-2xl font-bold mb-8">
            Related Companies
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            {relatedCompanies.map((related) => (
              <Link
                key={related.id}
                href={`/companies/${related.id}`}
                className="
                  bg-zinc-950
                  border
                  border-zinc-800
                  rounded-3xl
                  p-6
                  hover:border-purple-500
                  hover:-translate-y-1
                  transition-all
                  duration-300
                "
              >
                <div className="flex items-center gap-4 mb-4">

                  <div
                    className="
                      w-14
                      h-14
                      rounded-xl
                      bg-gradient-to-br
                      from-violet-600
                      to-purple-800
                      flex
                      items-center
                      justify-center
                      text-2xl
                    "
                  >
                    {related.logo}
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg">
                      {related.name}
                    </h3>

                    <p className="text-sm text-purple-400">
                      {related.category}
                    </p>
                  </div>

                </div>

                <p className="text-sm text-zinc-500 line-clamp-2">
                  {related.description}
                </p>
              </Link>
            ))}

          </div>

        </div>

      </div>
    </main>
  );
}