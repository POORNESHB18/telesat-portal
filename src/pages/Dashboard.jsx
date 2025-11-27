
import React from "react";

const topCards = [
  {
    id: 1,
    title: "Outstanding PO",
    value: "00",
    trendText: "8.5% Up from yesterday",
    trendType: "up",
    badgeClass: "bg-violet-100 text-violet-600",
  },
  {
    id: 2,
    title: "Pending Invoices",
    value: "00",
    trendText: "8.5% Up from yesterday",
    trendType: "up",
    badgeClass: "bg-emerald-100 text-emerald-600",
  },
  {
    id: 3,
    title: "Outstanding Payment",
    value: "00",
    trendText: "8.5% Down from yesterday",
    trendType: "down",
    badgeClass: "bg-amber-100 text-amber-600",
  },
  {
    id: 4,
    title: "Payable This Month",
    value: "00",
    trendText: "8.5% Up from yesterday",
    trendType: "up",
    badgeClass: "bg-sky-100 text-sky-600",
  },
  {
    id: 5,
    title: "Pending Reconciliation",
    value: "00",
    trendText: "8.5% Down from yesterday",
    trendType: "down",
    badgeClass: "bg-rose-100 text-rose-600",
  },
  {
    id: 6,
    title: "Pending Tickets",
    value: "00",
    trendText: "8.5% Up from yesterday",
    trendType: "up",
    badgeClass: "bg-cyan-100 text-cyan-600",
  },
];

const extraCards = [
  {
    id: 7,
    title: "Approved Invoices",
    value: "00",
    trendText: "3.2% Up from yesterday",
    trendType: "up",
    badgeClass: "bg-emerald-100 text-emerald-600",
  },
  {
    id: 8,
    title: "Rejected Invoices",
    value: "00",
    trendText: "1.1% Down from yesterday",
    trendType: "down",
    badgeClass: "bg-rose-100 text-rose-600",
  },
  {
    id: 9,
    title: "Open Disputes",
    value: "00",
    trendText: "Stable from yesterday",
    trendType: "neutral",
    badgeClass: "bg-slate-100 text-slate-600",
  },
  {
    id: 10,
    title: "Vendors Onboarded",
    value: "00",
    trendText: "12 New this week",
    trendType: "up",
    badgeClass: "bg-indigo-100 text-indigo-600",
  },
  {
    id: 11,
    title: "Payments Processed",
    value: "00",
    trendText: "5.4% Up from yesterday",
    trendType: "up",
    badgeClass: "bg-lime-100 text-lime-700",
  },
  
];

function MetricCard({ title, value, trendText, trendType, badgeClass }) {
  const trendColor =
    trendType === "up"
      ? "text-emerald-600"
      : trendType === "down"
      ? "text-rose-600"
      : "text-slate-500";

  const trendIcon =
    trendType === "up" ? "▲" : trendType === "down" ? "▼" : "■";

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 px-4 py-4 sm:px-6 sm:py-5 flex flex-col justify-between">
      {/* title + icon */}
      <div className="flex items-start justify-between gap-3">
        <div className="text-sm sm:text-base font-medium text-slate-700">
          {title}
        </div>
        <div
          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-base sm:text-lg font-semibold ${badgeClass}`}
        >
          {/* placeholder icon – swap with lucide later if you want */}
          <span>📄</span>
        </div>
      </div>

      {/* main value */}
      <div className="mt-3 sm:mt-4 text-2xl sm:text-3xl font-semibold text-slate-900">
        {value}
      </div>

      {/* trend */}
      <div className="mt-2 sm:mt-3 flex items-center gap-2 text-[11px] sm:text-xs">
        <span className={trendColor}>{trendIcon}</span>
        <span className={trendColor}>{trendText}</span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-5 sm:space-y-8">
      {/* heading */}
      <div className="px-1 sm:px-0">
        <h1 className="text-base sm:text-lg font-semibold text-slate-900">
          Dashboard
        </h1>
        <p className="text-[11px] sm:text-xs text-slate-500 mt-1">
          Overview of your purchase orders, invoices and payments.
        </p>
      </div>

      {/* first 6 cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        {topCards.map((card) => (
          <MetricCard key={card.id} {...card} />
        ))}
      </section>

      {/* extra 6 cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        {extraCards.map((card) => (
          <MetricCard key={card.id} {...card} />
        ))}
      </section>
    </div>
  );
}
