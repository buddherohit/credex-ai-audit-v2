import { AuditForm } from "@/components/forms/audit-form";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.15),transparent_40%)]" />

      <section className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 py-20">
        {/* Badge */}
        <div className="mb-6 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 backdrop-blur">
          AI Spend Intelligence Platform
        </div>

        {/* Heading */}
        <h1 className="max-w-4xl text-center text-5xl font-bold leading-tight tracking-tight md:text-7xl">
          Stop Overspending
          <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            {" "}
            on AI Tools
          </span>
        </h1>

        {/* Description */}
        <p className="mt-6 max-w-2xl text-center text-lg text-gray-400 md:text-xl">
          Analyze your AI stack, uncover hidden waste,
          and discover smarter alternatives instantly.
        </p>

        {/* Stats */}
        <div className="mt-14 grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur">
            <h3 className="text-4xl font-bold">$12k+</h3>

            <p className="mt-2 text-gray-400">
              Average Annual Savings
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur">
            <h3 className="text-4xl font-bold">500+</h3>

            <p className="mt-2 text-gray-400">
              AI Stacks Audited
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur">
            <h3 className="text-4xl font-bold">40%</h3>

            <p className="mt-2 text-gray-400">
              Average Cost Reduction
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="mt-16 w-full max-w-3xl">
          <AuditForm />
        </div>
      </section>
    </main>
  );
}