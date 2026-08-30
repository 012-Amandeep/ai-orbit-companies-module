import Link from "next/link";

export default function CompanyGrid({
  companies,
}: {
  companies: any[];
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950">

      {/* Header */}

      <div
        className="
          grid
          grid-cols-4
          border-b
          border-zinc-800
          px-6
          py-4
          text-sm
          font-medium
          text-zinc-400
        "
      >
        <div>Company</div>
        <div>Category</div>
        <div>Founded</div>
        <div>Employees</div>
      </div>

      {/* Rows */}

      {companies.map((company) => (
        <Link
          key={company.id}
          href={`/companies/${company.id}`}
          className="
            grid
            grid-cols-4
            items-center
            px-6
            py-5
            border-b
            border-zinc-800
            hover:bg-zinc-900
            transition
            group
          "
        >
          <div className="flex items-center gap-4">

            <div
              className="
                h-12
                w-12
                rounded-xl
                bg-gradient-to-br
                from-violet-600
                to-purple-800
                flex
                items-center
                justify-center
                text-xl
              "
            >
              {company.logo}
            </div>

            <div>
              <p className="font-medium text-white group-hover:text-purple-400 transition">
                {company.name}
              </p>

              <p className="text-xs text-zinc-500">
                View Details
              </p>
            </div>

          </div>

          <div className="text-zinc-400">
            {company.category}
          </div>

          <div className="text-zinc-400">
            {company.founded}
          </div>

          <div className="text-zinc-400">
            {company.employees}
          </div>
        </Link>
      ))}

    </div>
  );
}