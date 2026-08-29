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
    <>
      <div className="grid md:grid-cols-2 gap-4 mb-8">

        <select
          value={company1Id}
          onChange={(e) =>
            setCompany1Id(e.target.value)
          }
          className="bg-zinc-900 border border-zinc-800 rounded-lg p-3"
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

        <select
          value={company2Id}
          onChange={(e) =>
            setCompany2Id(e.target.value)
          }
          className="bg-zinc-900 border border-zinc-800 rounded-lg p-3"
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

      <div className="overflow-x-auto">
        <table className="w-full border border-zinc-800">

          <thead>
            <tr className="bg-zinc-900">
              <th className="p-4 text-left">
                Attribute
              </th>

              <th className="p-4 text-left">
                {company1.name}
              </th>

              <th className="p-4 text-left">
                {company2.name}
              </th>
            </tr>
          </thead>

          <tbody>

            <tr className="border-t border-zinc-800">
              <td className="p-4">Founded</td>
              <td className="p-4">
                {company1.founded}
              </td>
              <td className="p-4">
                {company2.founded}
              </td>
            </tr>

            <tr className="border-t border-zinc-800">
              <td className="p-4">Employees</td>
              <td className="p-4">
                {company1.employees}
              </td>
              <td className="p-4">
                {company2.employees}
              </td>
            </tr>

            <tr className="border-t border-zinc-800">
              <td className="p-4">Category</td>
              <td className="p-4">
                {company1.category}
              </td>
              <td className="p-4">
                {company2.category}
              </td>
            </tr>

            <tr className="border-t border-zinc-800">
              <td className="p-4">
                Headquarters
              </td>
              <td className="p-4">
                {company1.headquarters}
              </td>
              <td className="p-4">
                {company2.headquarters}
              </td>
            </tr>

          </tbody>

        </table>
      </div>
    </>
  );
}