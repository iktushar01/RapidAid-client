import { ArrowRight, HeartPulse } from "lucide-react";
import { Button } from "@/components/landing/ui/Button";

export default function CTA() {
  return (
    <section className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-red-500/20 bg-gradient-to-br from-red-950/80 via-slate-950 to-black p-10 sm:p-16">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-red-500/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-red-600/10 blur-3xl" />

        <div className="relative text-center">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/20 ring-1 ring-red-500/40">
            <HeartPulse className="h-7 w-7 text-red-400" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Every second matters
            <br />
            <span className="text-red-400">in an emergency.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-lg text-slate-400">
            Whether you need urgent help or want to be someone&apos;s lifeline —
            RapidAid is ready when crisis strikes.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/login?redirect=/requests/create" size="lg">
              Request Help
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/register" variant="secondary" size="lg">
              Join as Donor
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
