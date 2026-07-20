"use client";

import Link from "next/link";

import {
  usePathname,
  useRouter,
} from "next/navigation";

import {
  LayoutDashboard,
  Users,
  FileSearch,
  Trophy,
  LogOut,
  Briefcase,
  ClipboardList,
} from "lucide-react";

import { useAuth } from "@/context/AuthContext";

export default function Sidebar() {

  const pathname =
    usePathname();

  const router =
    useRouter();

  const {
    user,
    logout,
  } = useAuth();

  if (!user) return null;

  const links = [

    // ADMIN DASHBOARD
    {
      href: "/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
      roles: ["Admin"],
    },

    // EMPLOYEE DASHBOARD
    {
      href: "/employee",
      label: "Employee Dashboard",
      icon: LayoutDashboard,
      roles: ["Employee"],
    },

    // CANDIDATES
    {
      href: "/candidates",
      label: "Candidates",
      icon: Users,
      roles: [
        "Admin",
        "Recruiter",
      ],
    },

    // JOB MANAGEMENT
    {
      href: "/jobs",
      label: "Jobs Management",
      icon: Briefcase,
      roles: [
        "Admin",
        "Recruiter",
      ],
    },

    // APPLICATIONS
    {
      href: "/applications",
      label: "Applications",
      icon: ClipboardList,
      roles: [
        "Admin",
        "Recruiter",
      ],
    },

    // RESUME ANALYZER
    {
      href: "/resume-analyzer",
      label: "Resume Analyzer",
      icon: FileSearch,
      roles: [
        "Admin",
        "Recruiter",
        "Employee",
      ],
    },

    // AI RANKING
    {
      href: "/ranking",
      label: "AI Ranking",
      icon: Trophy,
      roles: [
        "Admin",
        "Recruiter",
      ],
    },
  ];

  return (

    <aside className="fixed left-0 top-0 z-50 h-screen w-[290px] border-r border-white/10 bg-black/40 backdrop-blur-2xl">

      <div className="flex h-full flex-col p-6">

        {/* LOGO */}
        <div>

          <h1 className="text-4xl font-black text-white">
            AI HRMS
          </h1>

          <p className="mt-2 text-gray-400">
            Enterprise Recruitment
          </p>

        </div>

        {/* USER INFO */}
        <div className="mt-10 rounded-3xl border border-cyan-500/20 bg-cyan-500/10 p-5">

          <p className="text-gray-300">
            Logged in as
          </p>

          <h2 className="mt-2 text-2xl font-black text-cyan-300">
            {user.name}
          </h2>

          <p className="mt-2 text-gray-400">
            {user.role}
          </p>

        </div>

        {/* NAV LINKS */}
        <div className="mt-10 flex-1 space-y-4">

          {links
            .filter((link) =>
              link.roles.includes(
                user.role
              )
            )
            .map((link) => {

              const Icon =
                link.icon;

              const active =
                pathname ===
                link.href;

              return (

                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-4 rounded-3xl px-5 py-5 transition ${
                    active
                      ? "bg-gradient-to-r from-cyan-400 to-purple-500 text-white"
                      : "bg-white/5 text-gray-300 hover:bg-white/10"
                  }`}
                >

                  <Icon size={24} />

                  <span className="text-xl font-bold">
                    {link.label}
                  </span>

                </Link>
              );
            })}

        </div>

        {/* LOGOUT */}
        <button
          onClick={() => {

            logout();

            router.push("/login");

          }}
          className="flex items-center justify-center gap-3 rounded-3xl bg-red-500/20 py-5 text-xl font-black text-red-300 transition hover:bg-red-500/30"
        >

          <LogOut size={24} />

          Logout

        </button>

      </div>

    </aside>
  );
}