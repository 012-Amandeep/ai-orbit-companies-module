import CompareClient from "@/components/CompareClient";

export default function ComparePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-5xl mx-auto px-6 py-16">

        <h1 className="text-4xl font-bold mb-10">
          Compare Companies
        </h1>

        <CompareClient />

      </div>
    </main>
  );
}