"use client";

import { useEffect, useState } from "react";

import Sidebar from "@/components/Sidebar";

export default function CandidatesPage() {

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

  return (

    <>
      <Sidebar />

      <main className="min-h-screen overflow-hidden bg-[#030712] text-white">

        {/* BACKGROUND */}
        <div className="fixed inset-0 -z-10">

          <div className="absolute top-0 left-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[120px]" />

          <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-purple-500/10 blur-[120px]" />

        </div>

        {/* CONTENT */}
        <div className="mx-auto max-w-7xl px-4 py-10 lg:ml-[300px] lg:px-8">

          {/* HEADER */}
          <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">

            <div>

              <h1 className="text-4xl font-black tracking-tight md:text-6xl">
                Candidate Management
              </h1>

              <p className="mt-4 text-lg text-gray-400 md:text-xl">
                AI-powered recruiter candidate management platform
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
                Loading Candidates...
              </h2>

            </div>
          )}

          {/* EMPTY */}
          {!loading &&
            candidates.length === 0 && (

            <div className="mt-16 rounded-[36px] border border-white/10 bg-white/5 p-16 text-center backdrop-blur-xl">

              <h2 className="text-4xl font-black md:text-5xl">
                No Candidates Yet
              </h2>

              <p className="mt-6 text-lg text-gray-400 md:text-xl">

                Analyze resumes to populate the recruiter candidate system.

              </p>

            </div>
          )}

          {/* CARDS */}
          <div className="mt-12 grid gap-8 xl:grid-cols-2">

            {candidates.map(
              (
                candidate,
                index
              ) => (

                <div
                  key={index}
                  className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition hover:bg-white/10"
                >

                  {/* TOP */}
                  <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">

                    <div>

                      <h2 className="text-3xl font-black md:text-4xl">

                        {candidate.name}

                      </h2>

                      <p className="mt-3 text-lg text-gray-400 md:text-xl">

                        {candidate.role}

                      </p>

                    </div>

                    <div className="rounded-full bg-cyan-500/20 px-6 py-4 text-center text-2xl font-black text-cyan-300 md:text-3xl">

                      {candidate.score}/100

                    </div>
                  </div>

                  {/* BADGES */}
                  <div className="mt-8 flex flex-wrap gap-4">

                    <span className="rounded-full bg-green-500/20 px-5 py-3 text-base text-green-300 md:text-lg">

                      {candidate.recommendation}

                    </span>

                    <span className="rounded-full bg-purple-500/20 px-5 py-3 text-base text-purple-300 md:text-lg">

                      AI Verified

                    </span>

                  </div>

                  {/* SKILLS */}
                  <div className="mt-10">

                    <h3 className="mb-5 text-2xl font-black">
                      Technical Skills
                    </h3>

                    <div className="flex flex-wrap gap-3">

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
                  </div>

                  {/* VERDICT */}
                  <div className="mt-10 rounded-[28px] border border-white/10 bg-black/20 p-6">

                    <h3 className="mb-5 text-2xl font-black">
                      Hiring Verdict
                    </h3>

                    <p className="text-base leading-8 text-gray-300 md:text-lg md:leading-9">

                      {candidate.verdict}

                    </p>

                  </div>

                  {/* FOOTER */}
                  <div className="mt-10 flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">

                    <div className="text-base text-gray-500 md:text-lg">

                      AI Generated Recruitment Analysis

                    </div>

                    <button
                      onClick={() =>
                        alert(candidate.name)
                      }
                      className="rounded-3xl bg-gradient-to-r from-cyan-400 to-purple-500 px-8 py-4 text-lg font-black transition hover:scale-[1.02] md:text-xl"
                    >

                      View Candidate

                    </button>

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