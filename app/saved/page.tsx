import SavedCompanies from "../../components/SavedCompanies";

export default function SavedPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-20">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-bold mb-10">
          Saved Companies
        </h1>

        <SavedCompanies />

      </div>
    </main>
  );
}