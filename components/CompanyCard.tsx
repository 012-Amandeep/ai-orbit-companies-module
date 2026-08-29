import Link from "next/link";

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
  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 hover:border-violet-500 transition-all duration-300">
      <div className="flex items-center gap-3 mb-4">
        <div className="text-3xl">{company.logo}</div>

        <div>
          <h3 className="text-white text-xl font-semibold">
            {company.name}
          </h3>

          <p className="text-sm text-violet-400">
            {company.category}
          </p>
        </div>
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