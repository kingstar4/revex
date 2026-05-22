import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type InteriorHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  primaryCta: string;
  secondaryCta?: string;
  secondaryHref?: string;
};

export default function InteriorHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  primaryCta,
  secondaryCta,
  secondaryHref = "/dry-ice-blasting-services",
}: InteriorHeroProps) {
  return (
    <section className="relative min-h-[min(860px,100svh)] overflow-hidden border-b border-white/[0.07] bg-background pt-16">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,0.98)_0%,rgba(10,10,10,0.88)_40%,rgba(10,10,10,0.34)_74%,rgba(10,10,10,0.56)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-background to-transparent" />

      <div className="relative mx-auto flex min-h-[min(860px,100svh)] max-w-7xl items-end px-4 pb-16 pt-24 sm:px-6 sm:pb-20 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-5 text-sm font-semibold uppercase text-orange-400">
            {eyebrow}
          </p>
          <h1 className="text-balance text-4xl font-black leading-[1.06] text-white sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
            {description}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              className="gradient-cta h-12 justify-center px-6 text-base font-semibold text-black"
            >
              <Link href="/#contact">
                {primaryCta}
                <ArrowRight />
              </Link>
            </Button>
            {secondaryCta && (
              <Button
                asChild
                variant="outline"
                className="h-12 border-white/25 bg-black/20 px-6 text-base text-white hover:border-orange-400 hover:bg-orange-500/10 hover:text-orange-200"
              >
                <Link href={secondaryHref}>{secondaryCta}</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
