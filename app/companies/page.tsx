import CompanyGrid from "../../components/CompanyGrid";

export default function CompaniesPage() {
  return (
    <main>

      <section className="py-24 border-b border-zinc-900">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <h1 className="text-6xl md:text-7xl font-bold mb-8">
            Discover AI Companies
          </h1>

          <p className="text-zinc-400 text-lg mb-10">
            Explore the world's leading AI companies,
            startups and research labs.
          </p>

          <input
            placeholder="Search companies..."
            className="
            w-full
            max-w-3xl
            h-16
            bg-zinc-950
            border
            border-zinc-800
            rounded-2xl
            px-6
            text-lg
            outline-none
            focus:border-purple-500
            "
          />

          <div className="flex flex-wrap justify-center gap-3 mt-8">

            <button className="px-5 py-2 rounded-full border border-purple-500 text-purple-400">
              AI Research
            </button>

            <button className="px-5 py-2 rounded-full border border-zinc-800">
              Generative AI
            </button>

            <button className="px-5 py-2 rounded-full border border-zinc-800">
              Search AI
            </button>

            <button className="px-5 py-2 rounded-full border border-zinc-800">
              Enterprise AI
            </button>

            <button className="px-5 py-2 rounded-full border border-zinc-800">
              Video AI
            </button>

          </div>

        </div>

      </section>

      <CompanyGrid />

    </main>
  );
}