"use client";

import { useState } from "react";

import Sidebar from "@/components/Sidebar";
import RoleGuard from "@/components/RoleGuard";

export default function ResumeAnalyzerPage() {

  const [resume, setResume] = useState("");

  const [analysis, setAnalysis] =
    useState<Record<string, any> | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [uploading, setUploading] =
    useState(false);

  const [error, setError] =
    useState("");

  // FILE UPLOAD
  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    const file = e.target.files?.[0];

    if (!file) return;

    setUploading(true);

    setError("");

    try {

      const formData = new FormData();

      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      console.log(data);

      if (data.success && data.text) {

        setResume(data.text);

        setError("");

      } else {

        setError(
          "Resume extraction failed."
        );
      }

    } catch (error) {

      console.log(error);

      setError(
        "File upload failed."
      );

    } finally {

      setUploading(false);
    }
  };

  // AI ANALYSIS
  const handleAnalyze = async () => {

    if (!resume.trim()) {

      setError(
        "Please paste or upload a resume."
      );

      return;
    }

    setLoading(true);

    setError("");

    try {

      // AI ANALYSIS API
      const res = await fetch("/api/resume", {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          text: resume,
        }),
      });

      const data = await res.json();

      console.log(data);

      if (data.error) {

        setError(data.error);

        setLoading(false);

        return;
      }

      setAnalysis(data.data);

      // SAVE TO POSTGRESQL DATABASE
      await fetch("/api/candidates", {

        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({

          name:
            resume.split("\n")[0] ||
            "Unknown Candidate",

          role:
            resume.split("\n")[1] ||
            "Developer",

          score:
            data.data.score,

          recommendation:
            data.data.recommendation,

          verdict:
            data.data.hiring_verdict,

          skills:
            data.data.skills,
        }),
      });

    } catch (err) {

      console.log(err);

      setError(
        "AI analysis failed."
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <RoleGuard
      allowedRoles={[
        "Admin",
        "Recruiter",
        "Employee",
      ]}
    >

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
                AI Resume Analyzer
              </h1>

              <p className="mt-4 max-w-2xl text-lg text-gray-400 md:text-xl">
                Intelligent AI-powered recruitment engine for modern HR teams.
              </p>

            </div>

            <div className="rounded-3xl border border-cyan-500/20 bg-cyan-500/10 px-8 py-6">

              <h2 className="text-4xl font-black text-cyan-300 md:text-5xl">
                AI HRMS
              </h2>

              <p className="mt-2 text-gray-300">
                Enterprise Recruitment Suite
              </p>

            </div>
          </div>

          {/* MAIN GRID */}
          <div className="mt-12 grid gap-10 xl:grid-cols-2">

            {/* LEFT */}
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl md:p-8">

              <div className="flex items-center justify-between">

                <h2 className="text-3xl font-black md:text-4xl">
                  Candidate Resume
                </h2>

                <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-cyan-300">
                  AI Ready
                </span>

              </div>

              {/* FILE UPLOAD */}
              <div className="mt-8">

                <label className="mb-4 block text-lg font-semibold">
                  Upload Resume (DOCX)
                </label>

                <input
                  type="file"
                  accept=".docx"
                  onChange={handleFileUpload}
                  className="w-full rounded-2xl border border-white/10 bg-black/30 p-5 text-gray-300"
                />

                {uploading && (

                  <div className="mt-4 rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-4 text-cyan-300">

                    Extracting resume text...

                  </div>
                )}
              </div>

              {/* TEXTAREA */}
              <textarea
                value={resume}
                onChange={(e) =>
                  setResume(e.target.value)
                }
                placeholder="Paste candidate resume here..."
                className="mt-8 h-[500px] w-full rounded-[28px] border border-white/10 bg-black/30 p-6 text-base leading-8 text-gray-200 outline-none md:h-[650px] md:p-8 md:text-lg md:leading-9"
              />

              {/* BUTTON */}
              <button
                onClick={handleAnalyze}
                disabled={loading}
                className="mt-8 w-full rounded-[24px] bg-gradient-to-r from-cyan-400 to-purple-500 py-5 text-xl font-black text-white transition hover:scale-[1.01] md:py-6 md:text-2xl"
              >

                {loading
                  ? "Analyzing Resume..."
                  : "Analyze Resume"}

              </button>

              {/* ERROR */}
              {error && (

                <div className="mt-6 rounded-2xl border border-red-500/30 bg-red-500/10 p-5 text-red-300">

                  {error}

                </div>
              )}
            </div>

            {/* RIGHT */}
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl md:p-8">

              <div className="flex items-center justify-between">

                <h2 className="text-3xl font-black md:text-4xl">
                  AI Analysis
                </h2>

                <span className="rounded-full bg-purple-500/20 px-5 py-2 text-purple-300">
                  GPT Powered
                </span>

              </div>

              <div className="mt-8 h-[700px] overflow-y-auto rounded-[28px] border border-white/10 bg-black/20 p-6 md:h-[900px] md:p-8">

                {!analysis ? (

                  <div className="flex h-full items-center justify-center text-center text-xl text-gray-500 md:text-2xl">

                    AI analysis will appear here...

                  </div>

                ) : (

                  <div className="space-y-8">

                    {/* SCORE */}
                    <div className="rounded-[28px] border border-cyan-500/20 bg-cyan-500/10 p-8">

                      <p className="text-xl text-gray-300">
                        Technical Score
                      </p>

                      <h2 className="mt-4 text-6xl font-black text-cyan-300 md:text-8xl">
                        {analysis.score}/100
                      </h2>

                    </div>

                    {/* SUMMARY */}
                    <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">

                      <h3 className="mb-5 text-2xl font-black md:text-3xl">
                        Summary
                      </h3>

                      <p className="text-base leading-8 text-gray-300 md:text-lg md:leading-9">
                        {analysis.summary}
                      </p>

                    </div>

                    {/* SKILLS */}
                    <div className="rounded-[28px] border border-purple-500/20 bg-purple-500/10 p-8">

                      <h3 className="mb-5 text-2xl font-black md:text-3xl">
                        Skills
                      </h3>

                      <div className="flex flex-wrap gap-3">

                        {analysis.skills?.map(
                          (
                            skill: string,
                            index: number
                          ) => (

                            <span
                              key={index}
                              className="rounded-full bg-black/30 px-5 py-3 text-base text-purple-200 md:text-lg"
                            >

                              {skill}

                            </span>
                          )
                        )}
                      </div>
                    </div>

                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </RoleGuard>
  );
}