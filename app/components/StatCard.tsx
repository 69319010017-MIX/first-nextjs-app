interface StatCardProps {
  label: string;
  value: string | number;
  highlight?: boolean;
}

export default function StatCard({ label, value, highlight = false }: StatCardProps) {
  return (
    <div className="rounded-xl bg-white p-4 shadow">
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className={`text-2xl font-bold ${highlight ? "text-green-600" : ""}`}>{value}</dd>
    </div>
  );
}