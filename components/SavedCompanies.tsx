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
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold">
          No saved companies
        </h2>

        <p className="text-zinc-500 mt-2">
          Save companies to see them here.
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