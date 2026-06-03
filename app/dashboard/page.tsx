
"use client";

import { useEffect, useState } from "react";

import Sidebar from "@/components/Sidebar";
import RoleGuard from "@/components/RoleGuard";

export default function DashboardPage() {

  const [candidates, setCandidates] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const fetchCandidates = async () => {

      try {

        const res = await fetch(
          "/api/candidates"
        );

        const data = await res.json();

        setCandidates(data);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);
      }
    };

    fetchCandidates();

  }, []);

  const totalCandidates =
    candidates.length;

  const shortlisted =
    candidates.filter(
      (c) => c.score >= 85
    ).length;

  const rejected =
    candidates.filter(
      (c) => c.score < 60
    ).length;

  const avgScore =
    totalCandidates > 0
      ? Math.round(
          candidates.reduce(
            (acc, curr) =>
              acc + curr.score,
            0
          ) / totalCandidates
        )
      : 0;

  return (

    <RoleGuard
      allowedRoles={[
        "Admin",
      ]}
    >

      <Sidebar />

      <main className="min-h-screen overflow-hidden bg-[#030712] text-white">

        {/* BACKGROUND */}
        <div className="fixed inset-0 -z-10">

          <div className="absolute top-0 left-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[120px]" />

          <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-purple-500/10 blur-[120px]" />

        </div>

        <div className="mx-auto max-w-7xl px-6 py-10 lg:ml-[320px]">

          {/* HEADER */}
          <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">

            <div>

              <h1 className="text-4xl font-black tracking-tight md:text-6xl">
                AI HR Dashboard
              </h1>

              <p className="mt-4 text-lg text-gray-400 md:text-xl">
                Real-time AI recruitment analytics and workforce intelligence
              </p>

            </div>

            <div className="rounded-[32px] border border-cyan-500/20 bg-cyan-500/10 px-8 py-6">

              <p className="text-lg text-gray-300">
                Average AI Score
              </p>

              <h2 className="mt-3 text-5xl font-black text-cyan-300 md:text-6xl">

                {avgScore}%

              </h2>

            </div>
          </div>

          {/* STATS */}
          <div className="mt-12 grid gap-8 md:grid-cols-3">

            {/* TOTAL */}
            <div className="rounded-[32px] border border-cyan-500/20 bg-cyan-500/10 p-8">

              <p className="text-lg text-gray-300">
                Candidates Analyzed
              </p>

              <h2 className="mt-4 text-5xl font-black text-cyan-300 md:text-6xl">

                {totalCandidates}

              </h2>

            </div>

            {/* SHORTLISTED */}
            <div className="rounded-[32px] border border-green-500/20 bg-green-500/10 p-8">

              <p className="text-lg text-gray-300">
                Shortlisted
              </p>

              <h2 className="mt-4 text-5xl font-black text-green-300 md:text-6xl">

                {shortlisted}

              </h2>

            </div>

            {/* REJECTED */}
            <div className="rounded-[32px] border border-red-500/20 bg-red-500/10 p-8">

              <p className="text-lg text-gray-300">
                Rejected
              </p>

              <h2 className="mt-4 text-5xl font-black text-red-300 md:text-6xl">

                {rejected}

              </h2>

            </div>
          </div>

          {/* RECENT ANALYSIS */}
          <div className="mt-12 rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

            <div className="flex flex-wrap items-center justify-between gap-4">

              <div>

                <h2 className="text-3xl font-black md:text-4xl">
                  Recent AI Analysis
                </h2>

                <p className="mt-2 text-gray-400">
                  Live AI candidate recruitment tracking
                </p>

              </div>

              <span className="rounded-full bg-purple-500/20 px-5 py-3 text-lg text-purple-300">

                LIVE

              </span>
            </div>

            {/* LOADING */}
            {loading && (

              <div className="mt-10 rounded-3xl border border-white/10 bg-black/20 p-10 text-center text-xl text-gray-500">

                Loading candidates...

              </div>
            )}

            {/* EMPTY */}
            {!loading &&
              candidates.length === 0 && (

              <div className="mt-10 rounded-3xl border border-white/10 bg-black/20 p-10 text-center text-xl text-gray-500">

                No candidates analyzed yet.

              </div>
            )}

            {/* CANDIDATES */}
            <div className="mt-10 space-y-6">

              {candidates.map(
                (
                  candidate,
                  index
                ) => (

                  <div
                    key={index}
                    className="rounded-[30px] border border-white/10 bg-black/20 p-6 transition hover:bg-white/5"
                  >

                    <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">

                      {/* LEFT */}
                      <div>

                        <h3 className="text-2xl font-black md:text-3xl">

                          {candidate.name}

                        </h3>

                        <p className="mt-2 text-lg text-gray-400 md:text-xl">

                          {candidate.role}

                        </p>

                        {/* SKILLS */}
                        <div className="mt-5 flex flex-wrap gap-3">

                          {candidate.skills
                            ?.slice(0, 6)
                            .map(
                              (
                                skill: string,
                                i: number
                              ) => (

                                <span
                                  key={i}
                                  className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm text-cyan-300 md:text-base"
                                >

                                  {skill}

                                </span>
                              )
                            )}
                        </div>
                      </div>

                      {/* RIGHT */}
                      <div className="text-right">

                        <div className="inline-block rounded-full bg-cyan-500/20 px-6 py-4 text-2xl font-black text-cyan-300 md:text-3xl">

                          {candidate.score}/100

                        </div>

                        <p className="mt-5 text-lg text-green-300 md:text-xl">

                          {candidate.recommendation}

                        </p>

                      </div>
                    </div>

                    {/* VERDICT */}
                    <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">

                      <p className="text-base leading-8 text-gray-300 md:text-lg md:leading-9">

                        {candidate.verdict}

                      </p>

                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </main>
    </RoleGuard>
  );
}

