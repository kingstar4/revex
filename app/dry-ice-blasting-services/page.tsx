import type { Metadata } from "next";
import {
  Boxes,
  ClipboardCheck,
  Factory,
  FlaskConical,
  Layers3,
  ScanSearch,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";
import InteriorHero from "@/components/marketing/InteriorHero";
import PageCta from "@/components/marketing/PageCta";

export const metadata: Metadata = {
  title: "Dry Ice Blasting Services | Revex",
  description:
    "Dry ice blasting services for industrial equipment, clean-in-place work, and downtime-sensitive facilities.",
};

const serviceAdvantages = [
  {
    icon: Sparkles,
    title: "Clean in place",
    description:
      "Reach equipment surfaces without treating every cleaning job like a teardown project.",
  },
  {
    icon: ShieldCheck,
    title: "Protect the work area",
    description:
      "Dry ice sublimates, so the process avoids water, chemical rinse cycles, and added secondary blast media.",
  },
  {
    icon: Layers3,
    title: "Fit the surface",
    description:
      "The cleaning plan can be tuned for geometry, buildup, access, and the production window.",
  },
];

const workflow = [
  {
    step: "01",
    title: "Assess the downtime source",
    description:
      "Start with the asset, contaminant, access constraints, and the production impact of current cleaning.",
  },
  {
    step: "02",
    title: "Plan the blasting window",
    description:
      "Match the dry ice approach, job controls, and operator workflow to the facility environment.",
  },
  {
    step: "03",
    title: "Clean the target surfaces",
    description:
      "Focus the blast on the equipment and buildup that blocks reliable operation or serviceability.",
  },
  {
    step: "04",
    title: "Return to operation",
    description:
      "Inspect the cleaned area and keep the handoff centered on asset readiness and uptime.",
  },
];

const environments = [
  {
    icon: Factory,
    title: "Manufacturing equipment",
    description:
      "Production machinery, hard-to-reach geometry, and cleaning windows where teardown has a cost.",
  },
  {
    icon: FlaskConical,
    title: "Regulated operations",
    description:
      "Facilities that care about residues, process control, and disciplined cleaning workflows.",
  },
  {
    icon: Boxes,
    title: "Maintenance teams",
    description:
      "Sites that need a repeatable method for buildup removal across assets and operators.",
  },
];

export default function ServicesPage() {
  return (
    <main className="w-full overflow-hidden">
      <Navbar />
      <InteriorHero
        eyebrow="Dry ice blasting services"
        title="Clean the equipment. Keep the operation moving."
        description="Revex dry ice blasting services are structured for facilities where cleaning quality and downtime pressure arrive together. The process uses dry ice media to remove buildup without adding water, chemical residue, or secondary blasting waste."
        image="/images/revex-services-hero.jpg"
        imageAlt="Dry ice blasting cleaning buildup from industrial rollers."
        primaryCta="Request a service assessment"
        secondaryCta="See equipment options"
        secondaryHref="/dry-ice-blasting-equipment"
      />

      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.68fr)_minmax(0,1fr)]">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase text-orange-400">
                Service design
              </p>
              <h2 className="text-balance text-3xl font-black text-white sm:text-5xl">
                A cleaning method built for uptime-sensitive work.
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {serviceAdvantages.map((advantage) => {
                const Icon = advantage.icon;

                return (
                  <article
                    key={advantage.title}
                    className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-6"
                  >
                    <Icon className="size-7 text-orange-400" />
                    <h3 className="mt-5 text-xl font-bold text-white">
                      {advantage.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-text-secondary">
                      {advantage.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase text-orange-400">
              Workflow
            </p>
            <h2 className="text-balance text-3xl font-black text-white sm:text-5xl">
              The service path should be easy to audit.
            </h2>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-white/[0.07] bg-white/[0.07] lg:grid-cols-4">
            {workflow.map((item) => (
              <article key={item.step} className="bg-surface-elevated p-7">
                <p className="metric-type text-lg font-bold text-orange-400">
                  {item.step}
                </p>
                <h3 className="mt-7 text-2xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-4 leading-7 text-text-secondary">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:px-8">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase text-orange-400">
              Best fit
            </p>
            <h2 className="text-balance text-3xl font-black text-white sm:text-5xl">
              Use the service where residue and downtime both matter.
            </h2>
            <p className="mt-5 max-w-xl leading-8 text-text-secondary">
              Revex can frame the job around the asset and the environment, not
              just a generic list of cleaning tasks.
            </p>
          </div>
          <div className="space-y-5">
            {environments.map((environment) => {
              const Icon = environment.icon;

              return (
                <article
                  key={environment.title}
                  className="grid gap-5 rounded-lg border border-white/[0.07] bg-white/[0.03] p-6 sm:grid-cols-[auto_minmax(0,1fr)]"
                >
                  <div className="flex size-12 items-center justify-center rounded-md bg-orange-500/15 text-orange-400">
                    <Icon className="size-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {environment.title}
                    </h3>
                    <p className="mt-3 leading-7 text-text-secondary">
                      {environment.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <article className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-8">
            <ScanSearch className="size-8 text-orange-400" />
            <h2 className="mt-6 text-3xl font-black text-white">
              Bring the constraint.
            </h2>
            <p className="mt-4 leading-8 text-text-secondary">
              Show Revex the asset, contaminant, access problem, and shutdown
              pressure. That produces a better service conversation than a
              square-foot estimate alone.
            </p>
          </article>
          <article className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-8">
            <ClipboardCheck className="size-8 text-orange-400" />
            <h2 className="mt-6 text-3xl font-black text-white">
              Leave with a plan.
            </h2>
            <p className="mt-4 leading-8 text-text-secondary">
              The next step can be a scheduled service job, an equipment
              recommendation, or a staged approach for an internal maintenance
              team.
            </p>
          </article>
        </div>
      </section>

      <PageCta
        eyebrow="Service assessment"
        title="Start with the equipment that keeps costing you time."
        description="Revex can help evaluate whether dry ice blasting fits the asset, the contaminant, and the uptime pressure behind the job."
        cta="Request service guidance"
      />
      <Footer />
    </main>
  );
}
