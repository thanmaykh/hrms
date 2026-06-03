"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import { useAuth } from "@/context/AuthContext";

import { ArrowLeft } from "lucide-react";

export default function LoginPage() {

  const router = useRouter();

  const { login } = useAuth();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const users = [

    {
      email: "admin@hrms.ai",
      password: "admin123",
      role: "Admin",
      name: "System Admin",
      redirect: "/dashboard",
    },

    {
      email: "hr@hrms.ai",
      password: "hr123",
      role: "Recruiter",
      name: "HR Recruiter",
      redirect: "/candidates",
    },

    {
      email: "employee@hrms.ai",
      password: "emp123",
      role: "Employee",
      name: "Employee User",
      redirect: "/resume-analyzer",
    },
  ];

  const handleLogin = async () => {

    setLoading(true);

    setError("");

    const foundUser =
      users.find(
        (u) =>
          u.email === email &&
          u.password === password
      );

    setTimeout(() => {

      if (!foundUser) {

        setError(
          "Invalid email or password"
        );

        setLoading(false);

        return;
      }

      login({

        name: foundUser.name,

        email: foundUser.email,

        role: foundUser.role,
      });

      router.push(
        foundUser.redirect
      );

    }, 1000);
  };

  return (

    <main className="min-h-screen bg-[#030712] text-white flex items-center justify-center overflow-hidden px-6">

      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10">

        <div className="absolute top-0 left-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-purple-500/10 blur-[120px]" />

      </div>

      <div className="w-full max-w-6xl grid xl:grid-cols-2 gap-16 items-center">

        {/* LEFT */}
        <div>

          <h1 className="text-7xl font-black leading-tight">
            AI HRMS
          </h1>

          <p className="mt-8 text-2xl leading-10 text-gray-400">

            Intelligent enterprise
            recruitment platform
            powered by artificial
            intelligence.

          </p>

          <div className="mt-12 grid grid-cols-3 gap-6">

            <div className="rounded-3xl border border-cyan-500/20 bg-cyan-500/10 p-6">

              <h2 className="text-5xl font-black text-cyan-300">
                98%
              </h2>

              <p className="mt-3 text-gray-300">
                AI Accuracy
              </p>
            </div>

            <div className="rounded-3xl border border-purple-500/20 bg-purple-500/10 p-6">

              <h2 className="text-5xl font-black text-purple-300">
                1200+
              </h2>

              <p className="mt-3 text-gray-300">
                Candidates
              </p>
            </div>

            <div className="rounded-3xl border border-green-500/20 bg-green-500/10 p-6">

              <h2 className="text-5xl font-black text-green-300">
                85%
              </h2>

              <p className="mt-3 text-gray-300">
                Hiring Rate
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl p-10">

          <h2 className="text-5xl font-black">
            Secure Login
          </h2>

          <p className="mt-4 text-gray-400 text-lg">
            Login to access your HRMS dashboard
          </p>

          {/* EMAIL */}
          <div className="mt-10">

            <label className="text-lg font-semibold">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              placeholder="Enter email"
              className="mt-4 w-full rounded-3xl border border-white/10 bg-black/20 px-6 py-5 text-xl outline-none"
            />
          </div>

          {/* PASSWORD */}
          <div className="mt-8">

            <label className="text-lg font-semibold">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              placeholder="Enter password"
              className="mt-4 w-full rounded-3xl border border-white/10 bg-black/20 px-6 py-5 text-xl outline-none"
            />
          </div>

          {/* ERROR */}
          {error && (

            <div className="mt-6 rounded-2xl border border-red-500/20 bg-red-500/10 p-5 text-red-300">
              {error}
            </div>
          )}

          {/* LOGIN BUTTON */}
          <button
            onClick={handleLogin}
            className="mt-10 w-full rounded-3xl bg-gradient-to-r from-cyan-400 to-purple-500 py-6 text-2xl font-black transition hover:scale-[1.01]"
          >

            {loading
              ? "Authenticating..."
              : "Login"}

          </button>

          {/* HOME BUTTON */}
          <button
            onClick={() =>
              router.push("/")
            }
            className="mt-5 flex w-full items-center justify-center gap-3 rounded-3xl border border-cyan-400 py-5 text-xl font-bold text-cyan-300 transition hover:bg-cyan-400 hover:text-black"
          >

            <ArrowLeft size={22} />

            Back To Home

          </button>

          {/* DEMO */}
          <div className="mt-10 rounded-3xl border border-white/10 bg-black/20 p-6">

            <h3 className="text-2xl font-black">
              Demo Accounts
            </h3>

            <div className="mt-6 space-y-4 text-gray-300">

              <div>
                <span className="text-cyan-300 font-bold">
                  Admin:
                </span>
                {" "}
                admin@hrms.ai / admin123
              </div>

              <div>
                <span className="text-purple-300 font-bold">
                  Recruiter:
                </span>
                {" "}
                hr@hrms.ai / hr123
              </div>

              <div>
                <span className="text-green-300 font-bold">
                  Employee:
                </span>
                {" "}
                employee@hrms.ai / emp123
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}