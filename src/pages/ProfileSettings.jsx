import React, { useState } from "react";
import { useApp } from "../context/AppContext.jsx";

const tabs = ["Edit Profile", "Preferences", "Quick Menu"];

export default function ProfileSettings() {
  const [activeTab, setActiveTab] = useState("Edit Profile");

  return (
    <div className="w-full max-w-5xl mx-auto">
      <h1 className="text-2xl font-semibold text-slate-900 mb-6">
        Settings
      </h1>

    
      <div className="border-b border-slate-200 mb-6">
        <nav className="flex gap-6 text-sm">
          {tabs.map((tab) => {
            const isActive = tab === activeTab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 -mb-px ${
                  isActive
                    ? "text-[#2563eb] font-medium border-b-2 border-[#2563eb]"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
        {activeTab === "Edit Profile" && <EditProfileTab />}
        {activeTab === "Preferences" && <PreferencesTab />}
        {activeTab === "Quick Menu" && <QuickMenuTab />}
      </div>
    </div>
  );
}

/* 3. USER PROFILE – updates context + header */
function EditProfileTab() {
  const { user, setUser } = useApp();
  const [form, setForm] = useState({
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phone: user.phone,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser((prev) => ({ ...prev, ...form }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setUser((prev) => ({ ...prev, avatar: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-8">
      {/* PROFILE PHOTO */}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <img
          src={user.avatar}
          alt="Profile"
          className="w-24 h-24 rounded-full object-cover"
        />
        <div className="flex flex-col gap-2">
          <label className="text-sm text-[#2563eb] font-medium cursor-pointer">
            <span>Change Photo</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarChange}
            />
          </label>
        </div>
      </div>

      
      <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-2 text-sm">
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-600">First Name</label>
          <input
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            className="border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#2563eb]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-slate-600">Last Name</label>
          <input
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            className="border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#2563eb]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-slate-600">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#2563eb]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-slate-600">Phone Number</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#2563eb]"
          />
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            className="px-4 py-2 rounded-md bg-[var(--primary-color)] text-white text-sm font-medium"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}


function PreferencesTab() {
  const { theme, setTheme } = useApp();

  const handleColorChange = (e) => {
    const color = e.target.value;
    setTheme((prev) => ({ ...prev, primaryColor: color }));
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setTheme((prev) => ({ ...prev, logo: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6 text-sm">
      <div>
        <h2 className="font-medium text-slate-800 mb-2">
          Theme Color
        </h2>
        <p className="text-slate-500 mb-3">
          Change the primary color of the portal.
        </p>
        <input
          type="color"
          value={theme.primaryColor}
          onChange={handleColorChange}
          className="w-16 h-10 border border-slate-300 rounded-md cursor-pointer"
        />
      </div>

      <div>
        <h2 className="font-medium text-slate-800 mb-2">Portal Logo</h2>
        <p className="text-slate-500 mb-3">
          Upload a custom logo to replace the default Telesat logo.
        </p>
        <div className="flex items-center gap-4">
          <img
            src={theme.logo}
            alt="Current logo"
            className="h-10 object-contain border rounded-md bg-slate-50 px-2"
          />
          <label className="px-3 py-2 border border-slate-300 rounded-md cursor-pointer hover:bg-slate-50">
            <span>Change Logo</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleLogoUpload}
            />
          </label>
        </div>
      </div>
    </div>
  );
}

/* 4. QUICK MENU – drag & drop sidebar order */
function QuickMenuTab() {
  const { menuItems, setMenuItems } = useApp();
  const [dragIndex, setDragIndex] = useState(null);

  const handleDragStart = (e, index) => {
    console.log("drag start at index:", index);
    setDragIndex(index);
    // 👇 required in Chrome to enable drop
    e.dataTransfer.setData("text/plain", String(index));
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e) => {
    e.preventDefault(); //without this, onDrop never fires
  };

  const handleDrop = (e, index) => {
    e.preventDefault();
    console.log("drop on index:", index, "from:", dragIndex);

    if (dragIndex === null || dragIndex === index) return;

    const updated = [...menuItems];
    const [moved] = updated.splice(dragIndex, 1);
    updated.splice(index, 0, moved);

    console.log("new order:", updated.map((i) => i.name));
    setMenuItems(updated);
    setDragIndex(null);
  };

  return (
    <div className="space-y-4 text-sm">
      <p className="text-slate-500">
        Drag and drop items to change the order of the sidebar menu.
        The order is saved locally.
      </p>

      <ul className="space-y-2">
        {menuItems.map((item, index) => (
          <li
            key={item.id}
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, index)}
            className="flex items-center justify-between px-4 py-2 rounded-md border border-slate-200 bg-slate-50 cursor-move select-none"
          >
            <span>{item.name}</span>
            <span className="text-xs text-slate-400">⋮⋮</span>
          </li>
        ))}
      </ul>
    </div>
  );
}






















