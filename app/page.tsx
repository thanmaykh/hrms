"use client";

import { useRouter } from "next/navigation";

import {
  Brain,
  Users,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Layers,
  Shield,
  Zap,
  BarChart3,
  FileSearch,
} from "lucide-react";

import { motion } from "framer-motion";

export default function HomePage() {

  const router = useRouter();

  return (

    <main className="relative min-h-screen overflow-hidden bg-[#050816] text-white">

      {/* BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute left-[-100px] top-[-100px] h-[450px] w-[450px] rounded-full bg-cyan-500/20 blur-[120px]" />

        <div className="absolute bottom-[-100px] right-[-100px] h-[450px] w-[450px] rounded-full bg-purple-500/20 blur-[120px]" />

      </div>

      {/* NAVBAR */}
      <nav className="relative z-20 flex items-center justify-between px-8 py-6">

        <motion.div
          initial={{
            opacity: 0,
            y: -20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
          }}
        >

          <h1 className="text-4xl font-black tracking-wide">

            AI HRMS

          </h1>

          <p className="mt-1 text-gray-400">
            Enterprise Recruitment Platform
          </p>

        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: -20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="flex items-center gap-4"
        >

          <button
            onClick={() =>
              router.push("/login")
            }
            className="rounded-full border border-cyan-400 px-6 py-3 font-semibold transition hover:bg-cyan-400 hover:text-black"
          >

            Login

          </button>

          <button
            onClick={() =>
              router.push("/dashboard")
            }
            className="rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 px-6 py-3 font-bold transition hover:scale-[1.03]"
          >

            Dashboard

          </button>

        </motion.div>
      </nav>

      {/* HERO */}
      <section className="relative z-20 flex flex-col items-center px-6 pt-20 text-center">

        <motion.h1
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="max-w-6xl text-6xl font-black leading-tight md:text-7xl"
        >

          AI Powered
          <span className="text-cyan-400">
            {" "}Recruitment
          </span>

          <br />

          For Modern Enterprises

        </motion.h1>

        <motion.p
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.2,
            duration: 0.8,
          }}
          className="mt-8 max-w-3xl text-xl leading-10 text-gray-300"
        >

          Intelligent resume analysis,
          AI candidate ranking,
          recruiter dashboards,
          employee management,
          and enterprise hiring intelligence.

        </motion.p>

        {/* HERO BUTTONS */}
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 0.5,
          }}
          className="mt-12 flex flex-col gap-6 sm:flex-row"
        >

          <button
            onClick={() =>
              router.push("/resume-analyzer")
            }
            className="flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 px-10 py-5 text-lg font-black transition hover:scale-[1.03]"
          >

            Start AI Analysis

            <ArrowRight size={22} />

          </button>

          <button
            onClick={() =>
              router.push("/candidates")
            }
            className="rounded-full border border-purple-400 px-10 py-5 text-lg font-semibold transition hover:bg-purple-500/20"
          >

            View Candidates

          </button>

        </motion.div>

        {/* STATS */}
        <div className="mt-24 grid gap-8 md:grid-cols-3">

          <StatCard
            icon={<Brain size={34} />}
            value="98%"
            label="AI Accuracy"
          />

          <StatCard
            icon={<Users size={34} />}
            value="1200+"
            label="Candidates Analyzed"
          />

          <StatCard
            icon={<Zap size={34} />}
            value="85%"
            label="Hiring Success Rate"
          />

        </div>

        {/* FEATURES */}
        <div className="mt-28 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          <FeatureCard
            icon={<FileSearch size={40} />}
            title="AI Resume Analyzer"
            desc="Deep resume analysis powered by AI recruitment intelligence."
          />

          <FeatureCard
            icon={<Users size={40} />}
            title="Candidate Management"
            desc="Manage and evaluate all applicants from one platform."
          />

          <FeatureCard
            icon={<BarChart3 size={40} />}
            title="AI Ranking Engine"
            desc="Automatically rank top candidates using AI scoring."
          />

          <FeatureCard
            icon={<ShieldCheck size={40} />}
            title="Enterprise Security"
            desc="Role-based authentication and protected HR workflows."
          />

        </div>

        {/* MODULES */}
        <div className="mt-32 max-w-7xl">

          <motion.h2
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            className="text-5xl font-black"
          >

            HRMS Modules

          </motion.h2>

          <div className="mt-14 grid gap-8 md:grid-cols-3">

            <ModuleCard
              icon={<Layers size={40} />}
              title="Resume Analyzer"
              desc="Analyze resumes instantly using advanced AI models."
              button="Open Analyzer"
              onClick={() =>
                router.push("/resume-analyzer")
              }
            />

            <ModuleCard
              icon={<Users size={40} />}
              title="Candidates"
              desc="Track and manage all candidates intelligently."
              button="View Candidates"
              onClick={() =>
                router.push("/candidates")
              }
            />

            <ModuleCard
              icon={<Shield size={40} />}
              title="AI Ranking"
              desc="Compare and rank candidates automatically."
              button="Open Ranking"
              onClick={() =>
                router.push("/ranking")
              }
            />

          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="mt-32 w-full max-w-6xl rounded-[40px] border border-cyan-500/20 bg-cyan-500/10 p-12 backdrop-blur-xl"
        >

          <h2 className="text-5xl font-black">
            Ready To Transform Recruitment?
          </h2>

          <p className="mt-6 text-xl leading-10 text-gray-300">
            Build intelligent hiring pipelines with AI-powered recruitment workflows.
          </p>

          <button
            onClick={() =>
              router.push("/login")
            }
            className="mt-10 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 px-10 py-5 text-xl font-black transition hover:scale-[1.03]"
          >

            Launch HRMS

          </button>

        </motion.div>

        {/* FOOTER */}
        <footer className="mt-32 w-full border-t border-white/10 py-10 text-center text-gray-500">

          © 2026 AI HRMS Platform —
          Intelligent Enterprise Recruitment System

        </footer>

      </section>
    </main>
  );
}

/* FEATURE CARD */
function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {

  return (

    <motion.div
      whileHover={{
        y: -8,
      }}
      className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
    >

      <div className="text-cyan-400">
        {icon}
      </div>

      <h2 className="mt-6 text-2xl font-black">
        {title}
      </h2>

      <p className="mt-4 leading-8 text-gray-300">
        {desc}
      </p>

    </motion.div>
  );
}

/* STAT CARD */
function StatCard({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {

  return (

    <motion.div
      whileHover={{
        scale: 1.04,
      }}
      className="rounded-[32px] border border-cyan-500/20 bg-cyan-500/10 p-10 backdrop-blur-xl"
    >

      <div className="text-cyan-300">
        {icon}
      </div>

      <h2 className="mt-6 text-6xl font-black text-cyan-300">
        {value}
      </h2>

      <p className="mt-4 text-lg text-gray-300">
        {label}
      </p>

    </motion.div>
  );
}

/* MODULE CARD */
function ModuleCard({
  icon,
  title,
  desc,
  button,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  button: string;
  onClick: () => void;
}) {

  return (

    <motion.div
      whileHover={{
        scale: 1.03,
      }}
      className="rounded-[36px] border border-purple-500/20 bg-purple-500/10 p-10 backdrop-blur-xl"
    >

      <div className="text-purple-300">
        {icon}
      </div>

      <h2 className="mt-6 text-3xl font-black">
        {title}
      </h2>

      <p className="mt-5 leading-9 text-gray-300">
        {desc}
      </p>

      <button
        onClick={onClick}
        className="mt-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 px-8 py-4 font-black transition hover:scale-[1.03]"
      >

        {button}

      </button>

    </motion.div>
  );
}