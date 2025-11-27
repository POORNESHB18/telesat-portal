import { useState } from "react";
import "./App.css";

import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import CustomerManagement from "./pages/Customermanagement.jsx";
import PoolManagement from "./pages/PoolManagement.jsx";
import PlanManagement from "./pages/PlanManagement.jsx";
import ProfileSettings from "./pages/ProfileSettings.jsx";

import Sidebar from "./components/Sidebar.jsx";
import { AppProvider, useApp } from "./context/AppContext.jsx";
import { Bell } from "lucide-react";
import { Menu } from "lucide-react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");

  if (!isLoggedIn) {
    return <Login onLoginSuccess={() => setIsLoggedIn(true)} />;
  }

  return (
    <AppProvider>
      <MainLayout
        activePage={activePage}
        onChangePage={setActivePage}
        onLogout={() => setIsLoggedIn(false)}
      />
    </AppProvider>
  );
}

function MainLayout({ activePage, onChangePage, onLogout }) {
  const { user } = useApp();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false); // 👈 NEW

  let content = null;

  if (activePage === "dashboard") {
    content = <Dashboard />;
  } else if (activePage === "customer-management") {
    content = <CustomerManagement />;
  } else if (activePage === "pool-management") {
    content = <PoolManagement />;
  } else if (activePage === "plan-management") {
    content = <PlanManagement />;
  } else if (activePage === "profile-settings") {
    content = <ProfileSettings />;
  }

  const breadcrumbTitle =
    activePage === "dashboard"
      ? "Dashboard"
      : activePage === "customer-management"
      ? "Customer Management"
      : activePage === "pool-management"
      ? "Pool Management"
      : activePage === "plan-management"
      ? "Plan Management"
      : "Settings";

  return (
    <div className="min-h-screen flex bg-[#f4f7fb]">
      {/* DESKTOP SIDEBAR (md and above) */}
      <div className="hidden md:block">
        <Sidebar activePage={activePage} onChangePage={onChangePage} />
      </div>

      {/* MOBILE SIDEBAR OVERLAY */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          {/* Sidebar panel */}
          <div className="w-64 bg-white border-r border-gray-200">
            <Sidebar
              activePage={activePage}
              onChangePage={(page) => {
                onChangePage(page);
                setIsMobileSidebarOpen(false); // close after navigation
              }}
            />
          </div>
          {/* Backdrop */}
          <div
            className="flex-1 bg-black/30"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
        </div>
      )}

      {/* RIGHT SIDE – header + content */}
      <div className="flex-1 flex flex-col">
        {/* HEADER */}
        <header className="h-16 bg-white border-b flex items-center justify-between px-4 md:px-8">
          <div className="flex items-center gap-2">
            {/* HAMBURGER – only on mobile */}
            <button
              className="md:hidden p-2 rounded-md hover:bg-slate-100"
              onClick={() => setIsMobileSidebarOpen(true)}
            >
              <Menu className="w-5 h-5 text-slate-700" />
            </button>

            <div className="text-sm text-slate-500">
              Home <span className="mx-1">›</span>
              <span className="font-medium text-slate-700">
                {breadcrumbTitle}
              </span>
            </div>
          </div>

          {/* RIGHT HEADER AREA (same as before) */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center bg-slate-50 border rounded-full px-4 py-2 text-sm text-slate-500 w-64">
              🔍
              <input
                className="bg-transparent border-0 outline-none flex-1 ml-2"
                placeholder="Search"
              />
            </div>

            <button className="relative p-2 rounded-full hover:bg-slate-100">
              <span role="img" aria-label="bell">
                🔔
              </span>
              <span className="absolute -top-1 -right-1 inline-flex items-center justify-center text-[10px] rounded-full bg-red-500 text-white px-1.5">
                6
              </span>
            </button>

            <div className="hidden sm:block text-sm text-slate-600">
              English ▾
            </div>

            {/* PROFILE & DROPDOWN */}
            <div className="relative">
              <button
                onClick={() => setIsProfileMenuOpen((p) => !p)}
                className="flex items-center gap-2"
              >
                <img
                  src={user.avatar}
                  alt="Profile"
                  className="w-9 h-9 rounded-full object-cover"
                />
                <div className="hidden sm:block text-xs text-left">
                  <div className="font-medium text-slate-800">
                    {user.firstName} {user.lastName}
                  </div>
                  <div className="text-slate-500">Portal Admin</div>
                </div>
              </button>

              {isProfileMenuOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white border border-slate-200 rounded-xl shadow-lg text-sm z-50">
                  <button
                    onClick={() => {
                      onChangePage("profile-settings");
                      setIsProfileMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50"
                  >
                    Edit Profile
                  </button>
                  <button
                    onClick={() => {
                      setIsProfileMenuOpen(false);
                      onLogout();
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 text-red-500"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 p-4 md:p-8">{content}</main>
      </div>
    </div>
  );
}

export default App;
