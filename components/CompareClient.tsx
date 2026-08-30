"use client";

import { useState } from "react";
import { companies } from "@/data/companies";

export default function CompareClient() {
  const [company1Id, setCompany1Id] = useState(
    companies[0].id
  );

  const [company2Id, setCompany2Id] = useState(
    companies[1].id
  );

  const company1 = companies.find(
    (c) => c.id === company1Id
  );

  const company2 = companies.find(
    (c) => c.id === company2Id
  );

  if (!company1 || !company2) return null;

  return (
    <div className="space-y-8">

      {/* Selectors */}

      <div className="grid md:grid-cols-2 gap-5">

        <div>
          <label className="block text-sm text-zinc-400 mb-2">
            Company 1
          </label>

          <select
            value={company1Id}
            onChange={(e) =>
              setCompany1Id(e.target.value)
            }
            className="
              w-full
              bg-zinc-950
              border
              border-zinc-800
              rounded-xl
              p-4
              outline-none
              focus:border-purple-500
            "
          >
            {companies.map((company) => (
              <option
                key={company.id}
                value={company.id}
              >
                {company.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-zinc-400 mb-2">
            Company 2
          </label>

          <select
            value={company2Id}
            onChange={(e) =>
              setCompany2Id(e.target.value)
            }
            className="
              w-full
              bg-zinc-950
              border
              border-zinc-800
              rounded-xl
              p-4
              outline-none
              focus:border-purple-500
            "
          >
            {companies.map((company) => (
              <option
                key={company.id}
                value={company.id}
              >
                {company.name}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* Company Header Cards */}

      <div className="grid md:grid-cols-2 gap-6">

        <div className="border border-zinc-800 bg-zinc-950 rounded-2xl p-6">
          <div className="flex items-center gap-4">

            <div className="text-4xl">
              {company1.logo}
            </div>

            <div>
              <h3 className="text-2xl font-bold">
                {company1.name}
              </h3>

              <p className="text-purple-400">
                {company1.category}
              </p>
            </div>

          </div>
        </div>

        <div className="border border-zinc-800 bg-zinc-950 rounded-2xl p-6">
          <div className="flex items-center gap-4">

            <div className="text-4xl">
              {company2.logo}
            </div>

            <div>
              <h3 className="text-2xl font-bold">
                {company2.name}
              </h3>

              <p className="text-purple-400">
                {company2.category}
              </p>
            </div>

          </div>
        </div>

      </div>

      {/* Comparison Table */}

      <div
        className="
          overflow-hidden
          rounded-2xl
          border
          border-zinc-800
          bg-zinc-950
        "
      >
        <table className="w-full">

          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-900/50">

              <th className="p-5 text-left text-zinc-400 font-medium">
                Attribute
              </th>

              <th className="p-5 text-left">
                {company1.name}
              </th>

              <th className="p-5 text-left">
                {company2.name}
              </th>

            </tr>
          </thead>

          <tbody>

            <tr className="border-b border-zinc-800">
              <td className="p-5 text-zinc-500">
                Founded
              </td>

              <td className="p-5">
                {company1.founded}
              </td>

              <td className="p-5">
                {company2.founded}
              </td>
            </tr>

            <tr className="border-b border-zinc-800">
              <td className="p-5 text-zinc-500">
                Employees
              </td>

              <td className="p-5">
                {company1.employees}
              </td>

              <td className="p-5">
                {company2.employees}
              </td>
            </tr>

            <tr className="border-b border-zinc-800">
              <td className="p-5 text-zinc-500">
                Category
              </td>

              <td className="p-5">
                {company1.category}
              </td>

              <td className="p-5">
                {company2.category}
              </td>
            </tr>

            <tr>
              <td className="p-5 text-zinc-500">
                Headquarters
              </td>

              <td className="p-5">
                {company1.headquarters}
              </td>

              <td className="p-5">
                {company2.headquarters}
              </td>
            </tr>

          </tbody>

        </table>
      </div>

    </div>
  );
}