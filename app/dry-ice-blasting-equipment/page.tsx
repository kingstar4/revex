import type { Metadata } from "next";
import {
  ArrowRightLeft,
  BadgeCheck,
  Factory,
  GraduationCap,
  Settings2,
  SlidersHorizontal,
} from "lucide-react";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";
import InteriorHero from "@/components/marketing/InteriorHero";
import PageCta from "@/components/marketing/PageCta";

export const metadata: Metadata = {
  title: "Dry Ice Blasting Equipment | Revex",
  description:
    "Compare dry ice blasting equipment paths for light-duty work, precision cleaning, and continuous production demands.",
};

const machines = [
  {
    name: "UltraClean Pro",
    role: "Continuous production",
    media: "3 mm pellets",
    body:
      "A high-throughput equipment path for demanding industrial use where power, durability, and longer work cycles matter.",
  },
  {
    name: "EcoBlast Max",
    role: "Precision cleaning",
    media: "0.3 mm particles",
    body:
      "A finer-media route for delicate targets, tighter control, and work that needs careful cleaning precision.",
  },
  {
    name: "NanoClean S",
    role: "Lighter-duty jobs",
    media: "Shaved pellets",
    body:
      "A compact entry point for smaller cleaning tasks and operators building capability into their workflow.",
  },
];

const selectionFactors = [
  {
    icon: Factory,
    title: "Production demand",
    description:
      "Choose capacity and duty cycle around how often the machine must support real work.",
  },
  {
    icon: Settings2,
    title: "Surface sensitivity",
    description:
      "Media size and blast control matter when the target shifts from robust buildup to delicate detail.",
  },
  {
    icon: ArrowRightLeft,
    title: "Mobility and access",
    description:
      "The best machine still has to reach the asset, fit the facility, and support the operator.",
  },
];

const supportItems = [
  {
    icon: SlidersHorizontal,
    title: "Machine matching",
    description:
      "Compare systems against applications, dry ice form, control needs, and operator workflow.",
  },
  {
    icon: GraduationCap,
    title: "Training path",
    description:
      "Build confidence around setup, blasting choices, maintenance, and job execution.",
  },
  {
    icon: BadgeCheck,
    title: "Business fit",
    description:
      "Treat equipment as a service-capability decision, not a standalone spec sheet.",
  },
];

export default function EquipmentPage() {
  return (
    <main className="w-full overflow-hidden">
      <Navbar />
      <InteriorHero
        eyebrow="Dry ice blasting equipment"
        title="Choose equipment around the jobs you need to win."
        description="Revex equipment guidance connects the machine to the operator, the media, and the cleaning target. That makes the buying decision easier to defend and easier to use after delivery."
        image="/images/revex-equipment-hero.jpg"
        imageAlt="Dry ice blasting equipment staged in an industrial workshop."
        primaryCta="Discuss equipment needs"
        secondaryCta="View service approach"
      />

      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1fr)]">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase text-orange-400">
                Equipment lineup
              </p>
              <h2 className="text-balance text-3xl font-black text-white sm:text-5xl">
                Three equipment paths, one application question.
              </h2>
              <p className="mt-5 max-w-xl leading-8 text-text-secondary">
                Start with surface type, output demand, and the dry ice form
                required by the job. Then narrow the machine.
              </p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-lg border border-white/[0.07] bg-white/[0.07]">
              {machines.map((machine) => (
                <article
                  key={machine.name}
                  className="grid gap-5 bg-surface p-6 sm:grid-cols-[minmax(0,0.52fr)_minmax(0,1fr)] sm:p-7"
                >
                  <div>
                    <p className="text-sm font-semibold uppercase text-orange-400">
                      {machine.role}
                    </p>
                    <h3 className="mt-3 text-2xl font-bold text-white">
                      {machine.name}
                    </h3>
                    <p className="metric-type mt-4 text-sm font-semibold text-white/75">
                      {machine.media}
                    </p>
                  </div>
                  <p className="leading-8 text-text-secondary">
                    {machine.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase text-orange-400">
              Selection criteria
            </p>
            <h2 className="text-balance text-3xl font-black text-white sm:text-5xl">
              Do not buy the biggest system by default.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {selectionFactors.map((factor) => {
              const Icon = factor.icon;

              return (
                <article
                  key={factor.title}
                  className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-7"
                >
                  <Icon className="size-8 text-orange-400" />
                  <h3 className="mt-6 text-2xl font-bold text-white">
                    {factor.title}
                  </h3>
                  <p className="mt-4 leading-7 text-text-secondary">
                    {factor.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1fr)] lg:px-8">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase text-orange-400">
              Operator fit
            </p>
            <h2 className="text-balance text-3xl font-black text-white sm:text-5xl">
              Equipment works better with a plan around it.
            </h2>
            <p className="mt-5 max-w-xl leading-8 text-text-secondary">
              Revex can keep the decision connected to applications, support,
              and the revenue opportunity behind the cleaning capability.
            </p>
          </div>
          <div className="space-y-5">
            {supportItems.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="grid gap-5 rounded-lg border border-white/[0.07] bg-white/[0.03] p-6 sm:grid-cols-[auto_minmax(0,1fr)]"
                >
                  <div className="flex size-12 items-center justify-center rounded-md bg-orange-500/15 text-orange-400">
                    <Icon className="size-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 leading-7 text-text-secondary">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <PageCta
        eyebrow="Equipment guidance"
        title="Match the dry ice blasting system to the work ahead."
        description="Share the target surfaces, production goals, and operator constraints. Revex can help narrow the machine path before the purchase becomes guesswork."
        cta="Plan the equipment fit"
      />
      <Footer />
    </main>
  );
}
