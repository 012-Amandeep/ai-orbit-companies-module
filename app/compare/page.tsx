import CompareClient from "@/components/CompareClient";

export default function ComparePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="border-b border-zinc-900">
        <div className="max-w-6xl mx-auto px-6 py-12">

          <h1 className="text-4xl md:text-5xl font-bold">
            Compare Companies
          </h1>

          <p className="mt-3 text-zinc-400 max-w-2xl">
            Compare AI companies side by side and explore their
            categories, scale, technologies, and positioning.
          </p>

        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-10">
        <CompareClient />
      </div>
    </main>
  );
}