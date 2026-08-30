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
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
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
            {categories.map((category) => (
              <button
                key={category}
                onClick={() =>
                  setSelectedCategory(category)
                }
                className={`px-5 py-2 rounded-full border transition ${
                  selectedCategory === category
                    ? "border-purple-500 text-purple-400 bg-purple-500/10"
                    : "border-zinc-800 text-zinc-400 hover:border-zinc-600"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {filteredCompanies.length > 0 ? (
          <CompanyGrid
            companies={filteredCompanies}
          />
        ) : (
          <div className="text-center py-20">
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