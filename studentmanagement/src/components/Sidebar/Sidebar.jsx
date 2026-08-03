import {
  LayoutDashboard,
  User,
  BookOpen,
  GraduationCap,
  ClipboardCheck,
  CreditCard,
  CalendarDays,
  Bell,
  Settings,
  LogOut,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      path: "/student/dashboard",
    },
    {
      name: "My Profile",
      icon: <User size={20} />,
      path: "/student/profile",
    },
    {
      name: "Courses",
      icon: <BookOpen size={20} />,
      path: "/student/courses",
    },
    {
      name: "Results",
      icon: <GraduationCap size={20} />,
      path: "/student/results",
    },
    {
      name: "Attendance",
      icon: <ClipboardCheck size={20} />,
      path: "/student/attendance",
    },
    {
      name: "Payment",
      icon: <CreditCard size={20} />,
      path: "/student/payment",
    },
    {
      name: "Routine",
      icon: <CalendarDays size={20} />,
      path: "/student/routine",
    },
    {
      name: "Notices",
      icon: <Bell size={20} />,
      path: "/student/notices",
    },
    {
      name: "Settings",
      icon: <Settings size={20} />,
      path: "/student/settings",
    },
  ];

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white flex flex-col">

      {/* Logo */}
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold text-blue-400">
          UniPortal
        </h1>

        <p className="text-sm text-slate-400">
          Student Management
        </p>
      </div>

      {/* Menu */}
      <nav className="flex-1 mt-5">

        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-6 py-3 transition duration-200
               ${
                 isActive
                   ? "bg-blue-600 text-white"
                   : "text-slate-300 hover:bg-slate-800 hover:text-white"
               }`
            }
          >
            {item.icon}

            <span>{item.name}</span>
          </NavLink>
        ))}

      </nav>

      {/* Logout */}
      <div className="border-t border-slate-700 p-4">

        <button
          className="flex items-center gap-3 w-full bg-red-500 hover:bg-red-600 px-4 py-3 rounded-lg transition"
        >
          <LogOut size={20} />

          Logout
        </button>

      </div>
    </aside>
  );
}

export default Sidebar;