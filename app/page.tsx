import Link from "next/link";
import { ArrowRight, Boxes, ShoppingBag, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen gradient-bg">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white">
            <ShoppingBag size={22} />
          </div>
          <div>
            <p className="text-lg font-black">Cartora</p>
            <p className="text-xs text-slate-500">Commerce command center</p>
          </div>
        </div>
        <Link className="button-primary" href="/dashboard">Open dashboard</Link>
      </nav>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <span className="badge bg-slate-100 text-slate-700">Online store operations</span>
          <h1 className="mt-6 max-w-3xl text-5xl font-black tracking-tight text-slate-950 md:text-7xl">
            Manage customers, products, and orders in one polished dashboard.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Cartora is a commerce operations workspace for tracking store performance, inventory, fulfillment, and payment status.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/dashboard" className="button-primary inline-flex items-center justify-center gap-2">
              Explore demo <ArrowRight size={18} />
            </Link>
            <a href="#features" className="button-secondary text-center">View features</a>
          </div>
        </div>

        <div className="card p-6">
          <div className="rounded-3xl bg-slate-950 p-6 text-white">
            <p className="text-sm text-slate-300">Store snapshot</p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {["Orders", "Revenue", "Low stock"].map((label, index) => (
                <div key={label} className="rounded-2xl bg-white/10 p-4">
                  <p className="text-3xl font-black">{["128", "$9.8k", "6"][index]}</p>
                  <p className="text-xs text-slate-300">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 space-y-3">
            {["Everyday Tote Bag", "Minimal Desk Lamp", "Travel Organizer"].map((item) => (
              <div key={item} className="rounded-2xl border border-slate-100 p-4">
                <p className="font-bold">{item}</p>
                <p className="mt-1 text-sm text-slate-500">Product, stock, price, and order relation included.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto grid max-w-7xl gap-4 px-6 pb-16 md:grid-cols-3">
        {[
          ["Order pipeline", "Track fulfillment, payment status, customer, and order totals.", ShoppingBag],
          ["Product catalog", "Manage SKU, category, price, and stock from a real database.", Boxes],
          ["Business insights", "Monitor revenue, customer segments, and low-stock products.", Sparkles]
        ].map(([title, desc, Icon]: any) => (
          <div className="card p-6" key={title}>
            <Icon className="text-slate-900" />
            <h3 className="mt-5 text-xl font-black">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
