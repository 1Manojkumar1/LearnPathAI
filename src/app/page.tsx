import Link from "next/link";
import { ArrowRight, BookOpen, Target, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-14 flex items-center border-b">
        <Link className="flex items-center justify-center font-bold text-xl text-emerald-500" href="#">
          LearnPath AI
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/login">
            Sign In
          </Link>
        </nav>
      </header>
      <main className="flex-1 bg-zinc-900">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 text-center px-4 md:px-6">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-teal-500">
            Master Any Skill with AI Guidance
          </h1>
          <p className="mx-auto mt-4 max-w-[700px] text-gray-500 md:text-xl">
            Turn your goals into structured learning paths. Stay consistent, track streaks, and get adaptive guidance every step of the way.
          </p>
          <div className="mt-8">
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-md bg-emerald-600 px-8 py-3 text-sm font-medium text-white shadow-none-none transition-colors hover:bg-emerald-600 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-indigo-700 disabled:pointer-events-none disabled:opacity-50"
            >
              Start Learning <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32 bg-zinc-950">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-10 sm:grid-cols-3">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-emerald-900/40 rounded-full text-emerald-500">
                  <Target className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold">Smart Paths</h2>
                <p className="text-gray-500">
                  AI generates structured lessons tailored to your topic and difficulty level.
                </p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-emerald-900/40 rounded-full text-emerald-500">
                  <Zap className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold">Build Checkpoints</h2>
                <p className="text-gray-500">
                  Stay accountable with engagement checkpoints and automated lesson chunking.
                </p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-emerald-900/40 rounded-full text-emerald-500">
                  <BookOpen className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold">Adaptive Guidance</h2>
                <p className="text-gray-500">
                  Unlock advanced insights and guidance by maintaining your learning streak.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-gray-500">© 2026 LearnPath AI. Hackathon Demo.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}

