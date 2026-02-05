"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/src/store";
import { logout } from "@/src/store/authSlice";

import {
  House,
  User,
  Users,
  ShoppingCart,
  SignOut,
  Bell,
  MagnifyingGlass,
  List,
  X,
} from "phosphor-react";

interface LayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pathname = usePathname();
  const dispatch = useDispatch();

  const user = useSelector((state: RootState) => state.auth.user);
  const [clientUser, setClientUser] = useState<typeof user>(null);

  useEffect(() => {
    setClientUser(user);
  }, [user]);

  if (!clientUser) return null;

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  const adminLinks = [
    { name: "داشبورد", icon: House, href: "/panel/dashboard" },
    { name: "اطلاعات شخصی", icon: User, href: "/panel/personalInfo" },
    { name: "لیست کاربران", icon: Users, href: "/panel/usersList" },
  ];

  const userLinks = [
    { name: "داشبورد", icon: House, href: "/panel/dashboard" },
    { name: "اطلاعات شخصی", icon: User, href: "/panel/personalInfo" },
    { name: "سفارشات", icon: ShoppingCart, href: "/panel/orders" },
  ];

  const links = clientUser.role === "admin" ? adminLinks : userLinks;

  const handleLogout = () => {
    dispatch(logout());
    window.location.href = "/auth/login";
  };

  return (
    <div className="h-screen bg-[#05070a] text-slate-100" dir="rtl">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`
          fixed top-0 right-0 h-full w-72
          bg-[#0d1117]/90 backdrop-blur-lg
          border-l border-white/5 z-50 flex flex-col
          transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "translate-x-full"}
          lg:translate-x-0
        `}
      >
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <h1 className="text-lg font-black">
            پنل <span className="text-cyan-400">کاربری</span>
          </h1>

          <button
            className="lg:hidden text-slate-400"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setSidebarOpen(false)}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                  ${
                    active
                      ? "bg-cyan-400/15 text-white shadow-[0_0_0_1px_rgba(34,211,238,0.25)]"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }
                `}
              >
                <Icon
                  size={20}
                  className={active ? "text-cyan-400" : ""}
                />
                <span className="text-sm font-medium">{link.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 bg-white/5 rounded-xl p-3">
            <div className="w-9 h-9 rounded-full bg-cyan-400/20 flex items-center justify-center text-cyan-400 font-bold">
              {clientUser.name?.[0] ?? "U"}
            </div>

            <div className="flex-1">
              <p className="text-xs font-bold truncate">
                {clientUser.name || "کاربر"}
              </p>
              <p className="text-[10px] text-slate-500">
                {clientUser.role === "admin" ? "ادمین" : "کاربر"}
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="text-slate-400 hover:text-rose-400 transition"
            >
              <SignOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      <div className="lg:mr-72 flex flex-col h-full">
        <header
          className="
            h-16 bg-[#0d1117]/70 backdrop-blur
            border-b border-white/5
            flex items-center justify-between
            px-4 lg:px-6 sticky top-0 z-30
          "
        >
          <button
            className="lg:hidden text-slate-300"
            onClick={() => setSidebarOpen(true)}
          >
            <List size={22} />
          </button>

          <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full w-full max-w-md">
            <MagnifyingGlass size={16} className="text-slate-400" />
            <input
              type="text"
              placeholder="جستجو در پنل..."
              className="bg-transparent text-sm outline-none placeholder:text-slate-500 w-full"
            />
          </div>

          <button className="text-slate-400 hover:text-white">
            <Bell size={20} />
          </button>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
