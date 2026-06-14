import { Clock, Droplets, Heart, Users } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "12,400+",
    label: "Active Donors",
    description: "Verified community members ready to respond",
  },
  {
    icon: Heart,
    value: "3,200+",
    label: "Lives Helped",
    description: "Successful emergency matches completed",
  },
  {
    icon: Droplets,
    value: "8,750+",
    label: "Emergency Requests",
    description: "Critical requests processed platform-wide",
  },
  {
    icon: Clock,
    value: "< 2 min",
    label: "Response Time",
    description: "Average time to first donor match",
  },
];

export default function Stats() {
  return (
    <section id="stats" className="relative bg-slate-950 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-red-400">
            Trusted Impact
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Numbers that save lives
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Demo metrics showcasing the scale and speed of community-driven
            emergency response.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-8 text-center transition-all duration-300 hover:border-red-500/30 hover:shadow-xl hover:shadow-red-500/10"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/15 ring-1 ring-red-500/25 transition-colors group-hover:bg-red-500/25">
                <stat.icon className="h-6 w-6 text-red-400" />
              </div>
              <p className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-red-400">
                {stat.label}
              </p>
              <p className="mt-3 text-sm text-slate-500">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
