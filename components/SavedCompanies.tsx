"use client";

import { useEffect, useState } from "react";
import { companies } from "../data/companies";
import CompanyCard from "./CompanyCard";

export default function SavedCompanies() {
  const [savedCompanies, setSavedCompanies] =
    useState<typeof companies>([]);

  useEffect(() => {
    const savedIds = JSON.parse(
      localStorage.getItem("savedCompanies") || "[]"
    );

    const filtered = companies.filter((company) =>
      savedIds.includes(company.id)
    );

    setSavedCompanies(filtered);
  }, []);

  if (savedCompanies.length === 0) {
    return (
      <div
        className="
          border
          border-zinc-800
          bg-zinc-950
          rounded-3xl
          p-16
          text-center
        "
      >
        <div className="text-6xl mb-6">
          ⭐
        </div>

        <h2 className="text-3xl font-bold mb-3">
          No Saved Companies
        </h2>

        <p className="text-zinc-400 max-w-md mx-auto">
          Start exploring AI companies and save your
          favorites to quickly access them later.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {savedCompanies.map((company) => (
        <CompanyCard
          key={company.id}
          company={company}
        />
      ))}
    </div>
  );
}