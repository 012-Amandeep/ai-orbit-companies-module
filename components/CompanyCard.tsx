"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Company = {
  id: string;
  name: string;
  logo: string;
  category: string;
  founded: number;
  employees: string;
  description: string;
};

export default function CompanyCard({
  company,
}: {
  company: Company;
}) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedCompanies = JSON.parse(
      localStorage.getItem("savedCompanies") || "[]"
    );

    setSaved(savedCompanies.includes(company.id));
  }, [company.id]);

  const toggleSave = () => {
    const savedCompanies = JSON.parse(
      localStorage.getItem("savedCompanies") || "[]"
    );

    let updated;

    if (savedCompanies.includes(company.id)) {
      updated = savedCompanies.filter(
        (id: string) => id !== company.id
      );
      setSaved(false);
    } else {
      updated = [...savedCompanies, company.id];
      setSaved(true);
    }

    localStorage.setItem(
      "savedCompanies",
      JSON.stringify(updated)
    );
  };

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 hover:border-violet-500 hover:shadow-lg hover:shadow-violet-500/10 transition-all duration-300">

      <div className="flex items-center justify-between mb-4">

        <div className="flex items-center gap-3">

          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-600 to-purple-800 flex items-center justify-center text-2xl">
            {company.logo}
          </div>

          <div>
            <h3 className="text-white text-xl font-semibold">
              {company.name}
            </h3>

            <p className="text-sm text-violet-400">
              {company.category}
            </p>
          </div>

        </div>

        <button
          onClick={toggleSave}
          className="text-2xl"
        >
          {saved ? "❤️" : "🤍"}
        </button>

      </div>

      <p className="text-zinc-400 text-sm mb-5 line-clamp-3">
        {company.description}
      </p>

      <div className="flex justify-between text-xs text-zinc-500 mb-5">
        <span>Founded {company.founded}</span>
        <span>{company.employees}</span>
      </div>

      <Link
        href={`/companies/${company.id}`}
        className="inline-flex w-full justify-center rounded-xl bg-violet-600 px-4 py-3 text-sm font-medium text-white hover:bg-violet-500 transition"
      >
        View Details
      </Link>

    </div>
  );
}