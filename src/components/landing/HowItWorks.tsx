import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/landing/ui/Card";

const steps = [
  {
    step: "01",
    title: "Create Emergency Request",
    description:
      "Describe the emergency, set your location, and specify the blood group needed.",
  },
  {
    step: "02",
    title: "System Finds Nearby Donors",
    description:
      "RapidAid scans the donor network and ranks matches by proximity and compatibility.",
  },
  {
    step: "03",
    title: "Donors Get Notified",
    description:
      "Eligible donors receive alerts via REST polling with request details and distance.",
  },
  {
    step: "04",
    title: "One Donor Accepts",
    description:
      "The first available donor confirms — locking the match and notifying the requester.",
  },
  {
    step: "05",
    title: "Help Is on the Way",
    description:
      "Status updates refresh on a polling interval until help arrives safely.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative border-y border-white/5 bg-black px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(239,68,68,0.06),transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-red-400">
            How It Works
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From crisis to help in five steps
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            A streamlined flow designed for speed under pressure.
          </p>
        </div>

        <div className="mt-16 hidden lg:block">
          <div className="relative flex items-start justify-between gap-2">
            <div className="absolute left-0 right-0 top-8 h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent" />
            {steps.map((item, index) => (
              <div key={item.step} className="relative flex flex-1 flex-col items-center text-center">
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-red-500/40 bg-slate-950 text-sm font-bold text-red-400 ring-4 ring-slate-950">
                  {item.step}
                </div>
                {index < steps.length - 1 && (
                  <ArrowRight className="absolute -right-3 top-6 z-20 h-4 w-4 text-red-500/50" />
                )}
                <h3 className="mt-5 text-sm font-semibold text-white">{item.title}</h3>
                <p className="mt-2 max-w-[180px] text-xs leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 space-y-4 lg:hidden">
          {steps.map((item) => (
            <Card key={item.step} className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-500/15 text-xs font-bold text-red-400 ring-1 ring-red-500/30">
                {item.step}
              </div>
              <div>
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{item.description}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-2 text-sm text-slate-500">
          <CheckCircle2 className="h-4 w-4 text-red-400" />
          <span>Average match initiation under 2 minutes</span>
        </div>
      </div>
    </section>
  );
}
