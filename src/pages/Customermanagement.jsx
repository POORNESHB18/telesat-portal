import React, { useMemo, useState } from "react";

const CUSTOMERS = [
  { id: 1, name: "AT & T", type: "Enterprise", industry: "Aviation", location: "Toronto", region: "Canada", status: "Active" },
  { id: 2, name: "Bell", type: "Government", industry: "Government", location: "Calgary", region: "Canada", status: "Deactivated" },
  { id: 3, name: "Tesco", type: "Enterprise", industry: "Aviation", location: "Vancouver", region: "Canada", status: "Active" },
  { id: 4, name: "TalkTalk", type: "Government", industry: "Aviation", location: "London", region: "United Kingdom", status: "Active" },
  { id: 5, name: "Viasat", type: "Service provider", industry: "Aviation", location: "Toronto", region: "Canada", status: "Active" },
  { id: 6, name: "Rogers", type: "Enterprise", industry: "Aviation", location: "Ottawa", region: "Canada", status: "Active" },
  { id: 7, name: "SkyNet", type: "Government", industry: "Government", location: "Montreal", region: "Canada", status: "Deactivated" },
  { id: 8, name: "Starlink", type: "Enterprise", industry: "Aviation", location: "Seattle", region: "USA", status: "Active" },
  { id: 9, name: "BT Group", type: "Enterprise", industry: "Aviation", location: "Manchester", region: "United Kingdom", status: "Active" },
  { id: 10, name: "Telstra", type: "Service provider", industry: "Aviation", location: "Sydney", region: "Australia", status: "Active" },
];

const PAGE_SIZE = 5;

export default function CustomerManagement() {
  const [filterOpen, setFilterOpen] = useState(false);
  const [filter, setFilter] = useState("All"); 
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filteredData = useMemo(() => {
    let data = [...CUSTOMERS];

    if (filter !== "All") {
      data = data.filter((c) => c.status === filter);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.location.toLowerCase().includes(q) ||
          c.region.toLowerCase().includes(q)
      );
    }

    return data;
  }, [filter, search]);

  const pageCount = Math.max(1, Math.ceil(filteredData.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);

  const pageData = filteredData.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  
  const applyFilter = (value) => {
    setFilter(value);
    setPage(1);
    setFilterOpen(false);
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
     
      <div>
        <h1 className="text-[18px] md:text-[26px] font-semibold text-slate-900">
          Customer Management
        </h1>
        <p className="mt-1 text-[12px] md:text-[13px] text-slate-500">
          Manage user accounts, roles, and permissions
        </p>
      </div>

     
      <div className="bg-white rounded-2xl border border-[#e3e8f3] shadow-sm overflow-hidden">
       
        <div className="px-5 md:px-7 pt-4 md:pt-5 pb-3 md:pb-4 border-b border-[#edf1fb] space-y-4 md:space-y-3">
         
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="text-[18px] font-semibold text-slate-900">
              All Customer
            </div>

            <div className="flex items-center gap-2">
              

              <div className="relative w-full max-w-xs">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[13px]">
                🔍
              </span>
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search"
                className="w-full pl-8 pr-3 py-1 rounded-b-sm border border-[#dde2f0] text-[13px] text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#0b173f]"
              />
            </div>
              <div className="relative">
                <button
                  onClick={() => setFilterOpen((v) => !v)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 text-[13px] border border-[#dde2f0] rounded-lg bg-white hover:bg-[#f6f8fd]"
                >
                  <span className="text-[13px]">⛃</span>
                  <span>Filter</span>
                </button>

                {filterOpen && (
                  <div className="absolute right-0 mt-2 w-36 bg-white border border-[#dde2f0] rounded-lg shadow-lg text-[13px] z-20">
                    {["All", "Active", "Deactivated"].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => applyFilter(opt)}
                        className={`block w-full text-left px-4 py-2 hover:bg-[#f6f8fd] ${
                          filter === opt ? "font-semibold text-[#0b173f]" : ""
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              
              <button className="inline-flex items-center gap-2 px-3 py-1.5 text-[13px] border border-[#dde2f0] rounded-lg bg-white hover:bg-[#f6f8fd]">
                <span>⭳</span>
                <span>Export</span>
              </button>
            </div>
          </div>

          
          <div className="flex justify-end">
           
          </div>
        </div>

       
        <div className="overflow-x-auto">
          <table className="min-w-full text-[13px] text-slate-700">
            <thead>
              <tr className="bg-[#e7f0ff] text-[#4b5c79]">
                <th className="px-5 md:px-7 py-3 font-medium text-left">
                  Organization Name
                </th>
                <th className="px-5 md:px-7 py-3 font-medium text-left">
                  Organisation type
                </th>
                <th className="px-5 md:px-7 py-3 font-medium text-left">
                  Industry
                </th>
                <th className="px-5 md:px-7 py-3 font-medium text-left">
                  Location
                </th>
                <th className="px-5 md:px-7 py-3 font-medium text-left">
                  Service Region
                </th>
                <th className="px-5 md:px-7 py-3 font-medium text-left">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {pageData.map((c, idx) => (
                <tr
                  key={c.id}
                  className={idx % 2 === 0 ? "bg-white" : "bg-[#f7f9fd]"}
                >
                  <td className="px-5 md:px-7 py-3">{c.name}</td>
                  <td className="px-5 md:px-7 py-3 text-slate-600">
                    {c.type}
                  </td>
                  <td className="px-5 md:px-7 py-3 text-slate-600">
                    {c.industry}
                  </td>
                  <td className="px-5 md:px-7 py-3 text-slate-600">
                    {c.location}
                  </td>
                  <td className="px-5 md:px-7 py-3 text-slate-600">
                    {c.region}
                  </td>
                  <td className="px-5 md:px-7 py-3">
                    <span
                      className={`inline-flex px-3 py-1 rounded-full text-[11px] font-medium ${
                        c.status === "Active"
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-amber-50 text-amber-600"
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        
        <div className="border-t border-[#edf1fb] bg-[#f9fafc] px-5 md:px-7 py-4">
          <div className="flex items-center justify-center gap-2 text-[13px]">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className={`px-3 py-1.5 rounded-full flex items-center gap-1 ${
                currentPage === 1
                  ? "text-slate-300 cursor-not-allowed"
                  : "text-slate-600 hover:bg-white"
              }`}
            >
              <span>←</span>
              <span>Previous</span>
            </button>

            {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                onClick={() => setPage(n)}
                className={`w-8 h-8 rounded-full text-[13px] flex items-center justify-center ${
                  n === currentPage
                    ? "bg-[#0b173f] text-white"
                    : "text-slate-600 hover:bg-white"
                }`}
              >
                {n}
              </button>
            ))}

            <button
              onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
              disabled={currentPage === pageCount}
              className={`px-3 py-1.5 rounded-full flex items-center gap-1 ${
                currentPage === pageCount
                  ? "text-slate-300 cursor-not-allowed"
                  : "text-slate-600 hover:bg-white"
              }`}
            >
              <span>Next</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
