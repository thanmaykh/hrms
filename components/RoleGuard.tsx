"use client";

import {
  useEffect,
  useState,
} from "react";

import { useRouter } from "next/navigation";

interface Props {

  allowedRoles: string[];

  children: React.ReactNode;
}

export default function RoleGuard({
  allowedRoles,
  children,
}: Props) {

  const router = useRouter();

  const [authorized, setAuthorized] =
    useState(false);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const storedUser =
      localStorage.getItem("user");

    if (!storedUser) {

      router.push("/login");

      return;
    }

    const user =
      JSON.parse(storedUser);

    if (
      allowedRoles.includes(
        user.role
      )
    ) {

      setAuthorized(true);
    }

    else {

      setAuthorized(false);
    }

    setLoading(false);

  }, []);

  if (loading) {

    return (

      <main className="min-h-screen bg-[#030712] flex items-center justify-center text-white">

        <div className="text-3xl font-black">
          Loading...
        </div>

      </main>
    );
  }

  if (!authorized) {

    return (

      <main className="min-h-screen bg-[#030712] text-white flex items-center justify-center px-6">

        <div className="rounded-[40px] border border-red-500/20 bg-red-500/10 p-12 text-center max-w-2xl">

          <h1 className="text-6xl font-black text-red-300">

            Access Denied

          </h1>

          <p className="mt-6 text-2xl text-gray-300 leading-10">

            You do not have permission
            to access this module.

          </p>

          <button
            onClick={() =>
              router.push("/login")
            }
            className="mt-10 rounded-3xl bg-gradient-to-r from-cyan-400 to-purple-500 px-10 py-5 text-2xl font-black"
          >

            Return to Login

          </button>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}