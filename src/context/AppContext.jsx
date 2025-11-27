import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import defaultLogo from "../assets/telesat-logo.svg";
import defaultAvatar from "../assets/profilelogo.png";

// base sidebar items – order can change
const initialMenuItems = [
  { id: "dashboard", name: "Dashboard", iconKey: "Home" },
  { id: "customer-management", name: "Customer Management", iconKey: "User" },
  { id: "pool-management", name: "Pool Management", iconKey: "Server" },
  { id: "plan-management", name: "Plan Management", iconKey: "ListTodo" },
];

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // THEME / WHITE LABEL
  const [theme, setTheme] = useState(() => ({
    primaryColor: "#0b173f",
    logo: defaultLogo,
  }));

  // USER PROFILE
  const [user, setUser] = useState(() => ({
    firstName: "Moni",
    lastName: "Roy",
    email: "moni.roy@example.com",
    phone: "+1 234 567 890",
    avatar: defaultAvatar,
  }));

  // QUICK MENU – SIDEBAR ORDER
  const [menuItems, setMenuItems] = useState(() => {
    const stored = localStorage.getItem("sidebar-order");
    return stored ? JSON.parse(stored) : initialMenuItems;
  });

  // keep theme color in a CSS variable for Tailwind
  useEffect(() => {
    document.documentElement.style.setProperty(
      "--primary-color",
      theme.primaryColor
    );
  }, [theme.primaryColor]);

  // persist sidebar order
  useEffect(() => {
    localStorage.setItem("sidebar-order", JSON.stringify(menuItems));
  }, [menuItems]);

  const value = { theme, setTheme, user, setUser, menuItems, setMenuItems };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
