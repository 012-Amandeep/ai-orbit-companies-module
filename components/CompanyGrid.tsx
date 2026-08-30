import CompanyCard from "./CompanyCard";

export default function CompanyGrid({
  companies,
}: {
  companies: any[];
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {companies.map((company) => (
        <CompanyCard
          key={company.id}
          company={company}
        />
      ))}
    </div>
  );
}