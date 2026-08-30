import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <section className="py-32 text-center border-b border-zinc-900">
        <div className="max-w-5xl mx-auto px-6">

          <p className="text-violet-400 mb-4">
            Discover the AI Ecosystem
          </p>

          <h1 className="text-7xl font-bold mb-8">
            The Home of
            <br />
            Everything AI
          </h1>

          <p className="text-zinc-400 text-xl max-w-3xl mx-auto mb-10">
            Explore AI companies, compare startups,
            save favorites, and discover the future
            of artificial intelligence.
          </p>

          <div className="flex justify-center gap-4">

            <Link
              href="/companies"
              className="px-8 py-4 rounded-xl bg-violet-600 hover:bg-violet-500 transition"
            >
              Explore Companies
            </Link>

            <Link
              href="/compare"
              className="px-8 py-4 rounded-xl border border-zinc-700 hover:border-violet-500 transition"
            >
              Compare Companies
            </Link>

          </div>

        </div>
      </section>

      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8">
              <h3 className="text-2xl font-semibold mb-4">
                Discover
              </h3>

              <p className="text-zinc-400">
                Browse leading AI companies,
                startups and research labs.
              </p>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8">
              <h3 className="text-2xl font-semibold mb-4">
                Compare
              </h3>

              <p className="text-zinc-400">
                Compare companies side-by-side
                across multiple attributes.
              </p>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8">
              <h3 className="text-2xl font-semibold mb-4">
                Save
              </h3>

              <p className="text-zinc-400">
                Keep track of your favorite
                companies and tools.
              </p>
            </div>

          </div>

        </div>
      </section>
    </main>
  );
}