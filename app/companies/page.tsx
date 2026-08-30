"use client";

import { useState } from "react";
import CompanyGrid from "../../components/CompanyGrid";
import { companies } from "../../data/companies";

export default function CompaniesPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const categories = [
    "All",
    "LLM",
    "Research",
    "AI Search",
    "Open Source",
    "Generative AI",
  ];

  const filteredCompanies = companies.filter((company) => {
    const query = search.toLowerCase();

    const matchesSearch =
      company.name.toLowerCase().includes(query) ||
      company.category.toLowerCase().includes(query) ||
      company.tags.some((tag) =>
        tag.toLowerCase().includes(query)
      );

    const matchesCategory =
      selectedCategory === "All" ||
      company.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Heading */}

        <div className="mb-8">
          <h1 className="text-4xl font-bold">
            AI Companies
          </h1>

          <p className="text-zinc-500 mt-2">
            Discover and compare leading AI companies.
          </p>
        </div>

        {/* Search */}

        <div className="mb-8">
          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search companies..."
            className="
              w-full
              h-14
              rounded-xl
              bg-zinc-950
              border
              border-zinc-800
              px-5
              outline-none
              transition
              focus:border-purple-500
            "
          />
        </div>

        {/* Filters */}

        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() =>
                setSelectedCategory(category)
              }
              className={`px-4 py-2 rounded-full border transition ${
                selectedCategory === category
                  ? "border-purple-500 bg-purple-500/10 text-purple-400"
                  : "border-zinc-800 text-zinc-400 hover:border-zinc-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Results */}

        {filteredCompanies.length > 0 ? (
          <CompanyGrid
            companies={filteredCompanies}
          />
        ) : (
          <div className="py-20 text-center">
            <h2 className="text-2xl font-semibold">
              No companies found
            </h2>

            <p className="text-zinc-500 mt-2">
              Try a different search term.
            </p>
          </div>
        )}

      </div>
    </main>
  );
}