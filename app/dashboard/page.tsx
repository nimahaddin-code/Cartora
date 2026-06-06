import { prisma } from "@/lib/prisma";
import { StatusBadge } from "@/components/StatusBadge";
import Link from "next/link";
import { DollarSign, PackageSearch, ShoppingCart, UsersRound } from "lucide-react";

export default async function DashboardPage() {
  const [orders, products, customers, revenue] = await Promise.all([
    prisma.order.findMany({ include: { customer: true, items: { include: { product: true } } }, orderBy: { createdAt: "desc" } }),
    prisma.product.findMany({ orderBy: { stock: "asc" } }),
    prisma.customer.findMany({ include: { orders: true }, orderBy: { createdAt: "desc" } }),
    prisma.order.aggregate({ _sum: { total: true }, where: { paymentStatus: "PAID" } })
  ]);

  const lowStock = products.filter((product) => product.stock <= 10);

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <header className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <Link href="/" className="text-sm font-semibold text-slate-500">← Back to home</Link>
            <h1 className="mt-3 text-4xl font-black tracking-tight">Cartora Dashboard</h1>
            <p className="mt-2 text-slate-600">Track commerce operations across customers, products, orders, and fulfillment.</p>
          </div>
          <div className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white">
            Demo user: admin@cartora.dev
          </div>
        </header>

        <section className="mt-8 grid gap-4 md:grid-cols-4">
          {[
            ["Revenue", `$${Number(revenue._sum.total ?? 0).toLocaleString()}`, DollarSign],
            ["Orders", orders.length, ShoppingCart],
            ["Customers", customers.length, UsersRound],
            ["Low stock", lowStock.length, PackageSearch]
          ].map(([label, value, Icon]: any) => (
            <div key={label} className="card p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-500">{label}</p>
                <Icon size={18} />
              </div>
              <p className="mt-4 text-4xl font-black">{value}</p>
            </div>
          ))}
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_0.8fr]">
          <div className="card overflow-hidden">
            <div className="border-b border-slate-100 p-6">
              <h2 className="text-xl font-black">Recent orders</h2>
              <p className="text-sm text-slate-500">Orders loaded from PostgreSQL through Prisma.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-left">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Order</th>
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Payment</th>
                    <th className="px-6 py-4">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <p className="font-bold">{order.orderNumber}</p>
                        <p className="mt-1 text-sm text-slate-500">{order.items.length} item groups</p>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <p className="font-semibold">{order.customer.name}</p>
                        <p className="text-slate-500">{order.customer.segment}</p>
                      </td>
                      <td className="px-6 py-4"><StatusBadge value={order.status} /></td>
                      <td className="px-6 py-4"><StatusBadge value={order.paymentStatus} /></td>
                      <td className="px-6 py-4 text-sm font-bold">${Number(order.total).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="card p-6">
              <h2 className="text-xl font-black">Low-stock products</h2>
              <div className="mt-5 space-y-3">
                {lowStock.length === 0 ? (
                  <p className="text-sm text-slate-500">No low-stock products.</p>
                ) : (
                  lowStock.map((product) => (
                    <div key={product.id} className="rounded-2xl border border-slate-100 p-4">
                      <p className="font-bold">{product.name}</p>
                      <p className="text-sm text-slate-500">{product.sku} · {product.category}</p>
                      <p className="mt-2 text-sm font-semibold">{product.stock} units left</p>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="card p-6">
              <h2 className="text-xl font-black">Customers</h2>
              <div className="mt-5 space-y-3">
                {customers.map((customer) => (
                  <div key={customer.id} className="rounded-2xl bg-slate-50 p-4">
                    <p className="font-bold">{customer.name}</p>
                    <p className="text-sm text-slate-500">{customer.segment} · {customer.orders.length} orders</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
