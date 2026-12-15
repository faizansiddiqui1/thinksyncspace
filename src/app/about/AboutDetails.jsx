"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, ChevronDown, Compass, Mail, MapPin, Scale, Sprout, UsersRound } from "lucide-react";

const offerings = [
  [Building2, "Flexible Workspaces & Amenities", "Private offices, shared workspaces, meeting rooms, and business event spaces equipped with full operational support, including reception services, mailroom handling, printing centers, stationery, telecommunications equipment, and food and beverage facilities."],
  [Mail, "Virtual Offices", "Establish a credible business presence with professional address, GST registration, mailroom handling, reception support, and on-demand access to meeting rooms and telecommunications equipment—without the overhead of a full-time physical office."],
  [Sprout, "Startup Incubation & Mentorship", "Guided business incubation, mentorship, and advisory support to help early-stage ventures and growing companies navigate challenges and accelerate growth."],
  [UsersRound, "Business Networking & Events", "Curated business meetings, summits, special events, and promotional activities designed to foster meaningful connections, partnerships, and business development."],
  [Scale, "Accounting, Legal & Compliance Support", "End-to-end advisory services covering business setup, company registration, back-office accounting, regulatory compliance, and legal support."],
  [Compass, "Financial, IT & Design Advisory", "Access to a trusted network of specialists across financial and advisory services, interior design consulting, and IT consulting and support."],
];

const primaryButton = "inline-flex h-12 w-fit items-center justify-center gap-2 rounded-full bg-[#a34326] px-3 font-semibold sm:px-5 text-white transition-colors hover:bg-[#86351e] focus-visible:outline-[#a34326]";

export default function AboutHero({ container, eyebrow }) {
  const [expanded, setExpanded] = useState(false);
  const panel = useRef(null);

  useEffect(() => {
    if (expanded && panel.current.getBoundingClientRect().top > window.innerHeight - 100) {
      panel.current.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  }, [expanded]);

  return (
    <>
      <section aria-labelledby="about-title" className={`${container} grid gap-7 pb-8 pt-6 sm:gap-10 sm:pb-12 sm:pt-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14 lg:pb-14 lg:pt-14`}>
        <div>
          <p className={eyebrow}>About ThinkSync Space</p>
          <h1 id="about-title" className="mt-3 text-[clamp(2.65rem,5.2vw,5.4rem)] font-semibold leading-[0.96] tracking-[-0.045em] sm:mt-4">
            Connecting people, spaces <span className="inline-block text-[#a34326]">&amp; possibilities.</span>
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-stone-700 sm:text-lg">
            ThinkSync Space helps independent professionals, startups, and enterprises discover, compare, book, and manage workspaces that fit the way they work. Whether you are a solo founder looking for a productive desk, a growing startup building a team, or an established company expanding into new markets, we connect you with flexible environments designed for focus, collaboration, and growth.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
            <Link href="/spaces" className={primaryButton}>
              Explore workspaces <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <button type="button" aria-expanded={expanded} aria-controls="about-offerings" onClick={() => setExpanded(!expanded)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#a34326] px-3 font-semibold sm:px-4 text-[#a34326] hover:bg-[#f5e9dc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
              {expanded ? "Read Less" : "Read More"}
              <ChevronDown aria-hidden="true" className={`size-4 motion-safe:transition-transform ${expanded ? "rotate-180" : ""}`} />
            </button>
          </div>
        </div>

        <figure className="overflow-hidden rounded-[1.5rem] border border-[#eaded1] bg-white shadow-[0_16px_40px_-30px_rgba(74,38,20,0.45)] sm:rounded-[1.75rem]">
          <div className="relative aspect-[3/2] bg-[#e8dbca]">
            <Image
              src="/about/mumbai-coworking.webp"
              alt="Illustration of professionals collaborating around a table in a Mumbai coworking studio"
              fill
              priority
              sizes="(min-width: 1280px) 620px, (min-width: 1024px) 52vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="flex items-center gap-2.5 px-4 py-3 text-sm font-semibold text-stone-700 sm:px-5">
            <MapPin aria-hidden="true" className="size-[18px] shrink-0 text-[#a34326]" />
            Starting in Mumbai, with a vision for India
          </figcaption>
        </figure>
      </section>
      <section id="about-offerings" aria-labelledby="offer-title" hidden={!expanded} ref={panel}
        className={`${container} scroll-mt-36 pb-12 motion-safe:animate-fade-in lg:scroll-mt-24 lg:pb-16`}>
        <div className="border-t border-[#e8ddcd] pt-8">
          <p className="max-w-3xl text-lg leading-relaxed text-stone-700">
            More than just a place to work, ThinkSync Space is built to be a complete business ecosystem. Drawing from our core mission of workspace facilitation and business incubation, we support emerging enterprises, startups, and existing companies with the infrastructure, networks, and advisory resources they need to launch, operate, and scale.
          </p>
          <h2 id="offer-title" className="my-6 text-4xl font-semibold tracking-tight">What We Offer</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {offerings.map(([Icon, title, description]) => (
              <article key={title} className="rounded-2xl border border-[#eaded1] bg-white p-5 sm:p-6">
                <Icon aria-hidden="true" className="size-6 text-[#a34326]" />
                <h3 className="mb-2 mt-4 text-2xl font-semibold leading-tight">{title}</h3>
                <p className="leading-relaxed text-stone-700">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
