// src/components/Sidebar.jsx
import React, { useState } from "react";
import { Home, User, Server, ListTodo, LogOut } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";

const iconMap = {
  Home,
  User,
  Server,
  ListTodo,
};

const Sidebar = ({ activePage, onChangePage,onLogout  }) => {
  const { theme, menuItems, setMenuItems } = useApp();
  const [dragIndex, setDragIndex] = useState(null);

  // --- DRAG & DROP HANDLERS ---

  const handleDragStart = (e, index) => {
    setDragIndex(index);
    e.dataTransfer.setData("text/plain", String(index)); // needed for Chrome
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e) => {
    e.preventDefault(); // allow dropping
  };

  const handleDrop = (e, index) => {
    e.preventDefault();
    if (dragIndex === null || dragIndex === index) return;

    const updated = [...menuItems];
    const [moved] = updated.splice(dragIndex, 1);
    updated.splice(index, 0, moved);

    setMenuItems(updated);
    setDragIndex(null);
  };

  return (
    <div className="h-screen w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* LOGO TOP */}
      <div>
        <div className="h-16 flex items-center px-6">
          <img src={theme.logo} alt="Logo" className="h-38 object-contain" />
        </div>
      </div>

      {/* MENU – DRAGGABLE ITEMS */}
      <nav className="flex flex-col gap-3 px-5 mt-6">
        {menuItems.map((item, index) => {
          const isActive = activePage === item.id;
          const Icon = iconMap[item.iconKey];

          return (
            <div
              key={item.id}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, index)}
              className="rounded-xl cursor-move"
            >
              <button
                type="button"
                onClick={() => onChangePage(item.id)}
                className={`flex items-center gap-4 w-full px-3 py-4 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[var(--primary-color)] text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.name}</span>
              </button>
            </div>
          );
        })}
      </nav>

      
      <button
        onClick={onLogout}   // ✅ call the prop
        className="mt-auto mb-10 ml-6 flex items-center gap-3 text-sm text-red-500 hover:text-red-700"
      >
        <LogOut className="w-5 h-5" />
        <span>Logout</span>
      </button>
    </div>
  );
};

export default Sidebar;






