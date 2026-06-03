"use client";

import { useEffect, useState } from "react";

import Sidebar from "@/components/Sidebar";

export default function RankingPage() {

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

        // SORT BY SCORE
        data.sort(
          (
            a: any,
            b: any
          ) =>
            b.score - a.score
        );

        setCandidates(data);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);
      }
    };

    fetchCandidates();

  }, []);

  return (

    <>
      <Sidebar />

      <main className="min-h-screen overflow-hidden bg-[#030712] text-white">

        {/* BACKGROUND */}
        <div className="fixed inset-0 -z-10">

          <div className="absolute top-0 left-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[120px]" />

          <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-purple-500/10 blur-[120px]" />

        </div>

        <div className="mx-auto max-w-7xl px-4 py-10 lg:ml-[300px] lg:px-8">

          {/* HEADER */}
          <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">

            <div>

              <h1 className="text-4xl font-black tracking-tight md:text-6xl">
                AI Candidate Ranking
              </h1>

              <p className="mt-4 text-lg text-gray-400 md:text-xl">
                AI-powered recruiter ranking and hiring intelligence
              </p>

            </div>

            <div className="rounded-[32px] border border-cyan-500/20 bg-cyan-500/10 px-8 py-6">

              <p className="text-lg text-gray-300">
                Total Candidates
              </p>

              <h2 className="mt-3 text-5xl font-black text-cyan-300 md:text-6xl">

                {candidates.length}

              </h2>

            </div>
          </div>

          {/* LOADING */}
          {loading && (

            <div className="mt-16 rounded-[36px] border border-white/10 bg-white/5 p-16 text-center backdrop-blur-xl">

              <h2 className="text-4xl font-black">
                Loading Rankings...
              </h2>

            </div>
          )}

          {/* EMPTY */}
          {!loading &&
            candidates.length === 0 && (

            <div className="mt-16 rounded-[36px] border border-white/10 bg-white/5 p-16 text-center backdrop-blur-xl">

              <h2 className="text-4xl font-black md:text-5xl">
                No Ranked Candidates Yet
              </h2>

              <p className="mt-6 text-lg text-gray-400 md:text-xl">

                Analyze resumes to generate AI rankings.

              </p>

            </div>
          )}

          {/* RANKING LIST */}
          <div className="mt-12 space-y-8">

            {candidates.map(
              (
                candidate,
                index
              ) => (

                <div
                  key={index}
                  className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition hover:bg-white/10"
                >

                  <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">

                    {/* LEFT */}
                    <div>

                      <div className="flex items-center gap-5">

                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/20 text-3xl font-black text-cyan-300">

                          #{index + 1}

                        </div>

                        <div>

                          <h2 className="text-3xl font-black md:text-4xl">

                            {candidate.name}

                          </h2>

                          <p className="mt-2 text-lg text-gray-400 md:text-xl">

                            {candidate.role}

                          </p>

                        </div>
                      </div>

                      {/* SKILLS */}
                      <div className="mt-8 flex flex-wrap gap-3">

                        {candidate.skills?.map(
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

                      {/* VERDICT */}
                      <div className="mt-8 rounded-[28px] border border-white/10 bg-black/20 p-6">

                        <p className="text-base leading-8 text-gray-300 md:text-lg md:leading-9">

                          {candidate.verdict}

                        </p>

                      </div>
                    </div>

                    {/* RIGHT */}
                    <div className="text-center">

                      <div className="rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 px-8 py-6 text-4xl font-black text-white md:text-5xl">

                        {candidate.score}

                      </div>

                      <p className="mt-5 text-xl font-bold text-green-300">

                        AI Score

                      </p>

                      <div className="mt-6 rounded-full bg-green-500/20 px-5 py-3 text-green-300">

                        {candidate.recommendation}

                      </div>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </main>
    </>
  );
}