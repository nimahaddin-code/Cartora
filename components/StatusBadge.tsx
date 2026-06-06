const styles: Record<string, string> = {
  PENDING: "bg-slate-100 text-slate-700",
  PAID: "bg-emerald-50 text-emerald-700",
  FULFILLING: "bg-amber-50 text-amber-700",
  SHIPPED: "bg-blue-50 text-blue-700",
  CANCELLED: "bg-rose-50 text-rose-700",
  UNPAID: "bg-orange-50 text-orange-700",
  REFUNDED: "bg-purple-50 text-purple-700"
};

export function StatusBadge({ value }: { value: string }) {
  return <span className={`badge ${styles[value] ?? "bg-slate-100 text-slate-700"}`}>{value}</span>;
}
