import {
  Bell,
  Brain,
  Droplets,
  MapPinned,
  Radio,
  Users,
} from "lucide-react";
import { Card } from "@/components/landing/ui/Card";

const features = [
  {
    icon: Radio,
    title: "Emergency Request System",
    description:
      "Post urgent help requests in seconds with blood type, location, and severity — instantly visible to the network.",
  },
  {
    icon: Users,
    title: "Smart Donor Matching",
    description:
      "Our engine scores nearby donors by distance, availability, and blood compatibility to find the best match fast.",
  },
  {
    icon: MapPinned,
    title: "Location-Based Help",
    description:
      "Haversine geo-matching pinpoints donors within your radius so help comes from people who can actually reach you.",
  },
  {
    icon: Bell,
    title: "API Notifications",
    description:
      "Donors receive instant API-driven alerts the moment a compatible emergency request is created nearby.",
  },
  {
    icon: Droplets,
    title: "Blood Group Matching",
    description:
      "Automatic compatibility checks ensure only eligible donors are notified — reducing wasted response time.",
  },
  {
    icon: Brain,
    title: "AI Emergency Analysis",
    description:
      "AI evaluates request urgency and context to prioritize life-threatening cases and guide faster decisions.",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative bg-slate-950 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-red-400">
            Platform Capabilities
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Built for emergencies, not convenience
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Every feature exists for one reason — getting the right help to the
            right person, faster.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              glow
              className="group hover:-translate-y-1 hover:bg-white/[0.06]"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/15 ring-1 ring-red-500/25 transition-colors group-hover:bg-red-500/25">
                <feature.icon className="h-6 w-6 text-red-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
