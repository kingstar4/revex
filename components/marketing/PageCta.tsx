import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type PageCtaProps = {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
};

export default function PageCta({
  eyebrow,
  title,
  description,
  cta,
}: PageCtaProps) {
  return (
    <section className="border-t border-white/[0.07] bg-surface py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase text-orange-400">
            {eyebrow}
          </p>
          <h2 className="text-balance text-3xl font-black leading-tight text-white sm:text-5xl">
            {title}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-text-secondary">
            {description}
          </p>
        </div>
        <Button
          asChild
          className="gradient-cta h-12 w-fit px-6 text-base font-semibold text-black"
        >
          <Link href="/#contact">
            {cta}
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
