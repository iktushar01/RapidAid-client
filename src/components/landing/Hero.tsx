import { Activity, HeartPulse, MapPin, Shield } from "lucide-react";
import { Button } from "@/components/landing/ui/Button";

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-3.5rem)] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-red-950 via-slate-950 to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(239,68,68,0.18),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(239,68,68,0.08),transparent_50%)]" />

      <div className="absolute inset-x-0 top-1/3 h-px bg-gradient-to-r from-transparent via-red-500/40 to-transparent" />
      <div className="absolute inset-x-0 top-1/3">
        <svg
          viewBox="0 0 1200 60"
          className="h-16 w-full opacity-40"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            d="M0,30 L200,30 L220,10 L240,50 L260,30 L480,30 L500,10 L520,50 L540,30 L760,30 L780,10 L800,50 L820,30 L1040,30 L1060,10 L1080,50 L1100,30 L1200,30"
            fill="none"
            stroke="rgba(239,68,68,0.6)"
            strokeWidth="2"
            className="heartbeat-line"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-7xl flex-col justify-center px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pb-28">
        <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-red-300">
          <Activity className="h-3.5 w-3.5" />
          Real-time emergency response
        </div>

        <h1 className="max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-7xl">
          Instant Emergency Response.{" "}
          <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
            Real People. Real Help.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 sm:text-xl">
          RapidAid connects people in critical moments with nearby donors and
          responders — matching by location, blood group, and urgency so help
          arrives when every second counts.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button href="/login?redirect=/requests/create" size="lg">
            Get Help Now
          </Button>
          <Button href="/register" variant="secondary" size="lg">
            Become a Donor
          </Button>
        </div>

        <div className="mt-14 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { icon: MapPin, label: "Location-based matching" },
            { icon: Shield, label: "Verified community" },
            { icon: HeartPulse, label: "Blood group compatibility" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3"
            >
              <Icon className="h-4 w-4 shrink-0 text-red-400" />
              <span className="text-sm text-slate-300">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
