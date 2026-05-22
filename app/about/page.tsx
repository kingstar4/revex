import type { Metadata } from "next";
import {
  Factory,
  Gauge,
  Handshake,
  ShieldCheck,
  UsersRound,
  Wrench,
} from "lucide-react";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";
import InteriorHero from "@/components/marketing/InteriorHero";
import PageCta from "@/components/marketing/PageCta";
import PageMetric from "@/components/marketing/PageMetric";

export const metadata: Metadata = {
  title: "About Revex | Industrial Dry Ice Blasting",
  description:
    "Learn how Revex connects dry ice blasting expertise, equipment, and operator support to reduce industrial downtime.",
};

const operatingValues = [
  {
    icon: UsersRound,
    title: "People first",
    description:
      "Operators, facility teams, and customers need clear guidance before they need a sales pitch.",
  },
  {
    icon: Wrench,
    title: "Craft matters",
    description:
      "Dry ice blasting succeeds when the method, nozzle, media, and workflow fit the surface and the shutdown window.",
  },
  {
    icon: Gauge,
    title: "Downtime is measurable",
    description:
      "Cleaning work should protect throughput, reduce teardown pressure, and get assets back to production.",
  },
];

const systemParts = [
  {
    icon: Factory,
    title: "Facility problem solving",
    description:
      "Revex positions cleaning as an uptime decision for manufacturing, maintenance, and regulated environments.",
  },
  {
    icon: ShieldCheck,
    title: "Method discipline",
    description:
      "The dry ice process is built around controlled removal with no water, chemicals, or secondary blast media left behind.",
  },
  {
    icon: Handshake,
    title: "Operator support",
    description:
      "Equipment recommendations, training, and service conversations stay connected to the real job in front of the operator.",
  },
];

export default function AboutPage() {
  return (
    <main className="w-full overflow-hidden">
      <Navbar />
      <InteriorHero
        eyebrow="About Revex"
        title="Industrial cleaning should protect revenue, not extend downtime."
        description="Revex brings dry ice blasting services, equipment guidance, and operator-minded support into one uptime-focused company. The point is not a cleaner surface alone. It is a better way to keep valuable production moving."
        image="/images/revex-about-hero.jpg"
        imageAlt="An industrial operator dry ice blasting production equipment in a factory."
        primaryCta="Talk to an uptime specialist"
        secondaryCta="Explore services"
      />

      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)] lg:px-8">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase text-orange-400">
              Why Revex exists
            </p>
            <h2 className="text-balance text-3xl font-black leading-tight text-white sm:text-5xl">
              Turn the cleaning conversation into an operational one.
            </h2>
          </div>
          <div className="space-y-6 text-base leading-8 text-text-secondary">
            <p>
              Revex frames dry ice blasting around the work industrial teams
              actually need to finish: cleaning machinery, protecting surfaces,
              limiting teardown, and recovering production time.
            </p>
            <p>
              That position connects service work and equipment selection. A
              facility may need an on-site cleaning partner today. An operator
              may need a machine, nozzle strategy, and training path tomorrow.
              Both decisions should lead back to uptime.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-surface py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          <PageMetric value="10,000+" label="Operators referenced by Revex across the dry ice blasting community." />
          <PageMetric value="50 states" label="Nationwide reach for a process built around varied industrial work." />
          <PageMetric value="1 focus" label="Link cleaning decisions to uptime, throughput, and revenue protection." />
        </div>
      </section>

      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase text-orange-400">
              What drives the company
            </p>
            <h2 className="text-balance text-3xl font-black text-white sm:text-5xl">
              Practical values for high-cost environments.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {operatingValues.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-7"
                >
                  <Icon className="size-8 text-orange-400" />
                  <h3 className="mt-6 text-2xl font-bold text-white">
                    {value.title}
                  </h3>
                  <p className="mt-4 leading-7 text-text-secondary">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1fr)]">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase text-orange-400">
                The Revex system
              </p>
              <h2 className="text-balance text-3xl font-black text-white sm:text-5xl">
                Expertise should travel from assessment to execution.
              </h2>
            </div>
            <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {systemParts.map((part) => {
                const Icon = part.icon;

                return (
                  <article
                    key={part.title}
                    className="grid gap-5 py-7 sm:grid-cols-[auto_minmax(0,1fr)]"
                  >
                    <div className="flex size-12 items-center justify-center rounded-md bg-orange-500/15 text-orange-400">
                      <Icon className="size-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {part.title}
                      </h3>
                      <p className="mt-3 leading-7 text-text-secondary">
                        {part.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <PageCta
        eyebrow="Next step"
        title="Bring the uptime problem, the equipment, and the cleaning constraint."
        description="Revex can help frame the job as a service need, an equipment decision, or a phased plan that supports both."
        cta="Start the conversation"
      />
      <Footer />
    </main>
  );
}
