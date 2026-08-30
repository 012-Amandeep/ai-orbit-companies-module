import SavedCompanies from "../../components/SavedCompanies";

export default function SavedPage() {
  return (
    <main className="min-h-screen bg-black text-white">

      <section className="border-b border-zinc-900">
        <div className="max-w-6xl mx-auto px-6 py-12">

          <h1 className="text-4xl md:text-5xl font-bold">
            Saved Companies
          </h1>

          <p className="mt-3 text-zinc-400 max-w-2xl">
            Keep track of AI companies you're interested in and
            quickly revisit them later.
          </p>

        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-10">
        <SavedCompanies />
      </div>

    </main>
  );
}