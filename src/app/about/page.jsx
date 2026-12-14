import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Building2, CalendarDays, Check, Clock3,
  DoorClosed, Handshake, Landmark, Mail, MapPin, PanelsTopLeft, PartyPopper,
  PencilRuler, SlidersHorizontal, Target, UsersRound,
} from "lucide-react";
import Header from "@/components/common/Header";
import Footer from "@/app/components/Footer";

export const metadata = {
  title: "About ThinkSync Space",
  description:
    "Meet the founder and discover the story behind ThinkSync Space, a Mumbai-first marketplace for flexible workspaces and business services across India.",
};

const sections = [
  ["Our story", "story"],
  ["Workspace solutions", "solutions"],
  ["Our ventures", "ventures"],
  ["Our values", "values"],
];

const solutions = [
  [UsersRound, "Coworking spaces", "Flexible shared workspaces for independent professionals and growing teams."],
  [DoorClosed, "Private offices", "Dedicated offices for teams that need privacy and room to focus."],
  [Building2, "Managed offices", "Customised workspaces with day-to-day operational support."],
  [Mail, "Virtual offices", "Business addresses, mail handling, and registration support where applicable."],
  [CalendarDays, "Meeting rooms", "Professional spaces for meetings, presentations, interviews, and training."],
  [Clock3, "Day passes", "Short-term access to a professional workspace when you need it."],
  [PartyPopper, "Event spaces", "Flexible venues for workshops, networking, and business gatherings."],
  [Landmark, "Commercial real estate", "Office search, commercial leasing, and property consulting.", "/real-estate"],
  [PencilRuler, "Interior design & fit-outs", "Workspace planning, interiors, branding, and execution support.", "/interior-design"],
  [SlidersHorizontal, "Custom workspace plans", "Workspace options tailored to your team size, budget, and business needs.", "/custom-plan"],
];

const ventures = [
  {
    name: "Hasmukh Sweets",
    category: "Indian sweets & traditional food",
    description: "Traditional Indian sweets made for everyday moments and special celebrations.",
    href: "https://hasmukhsweets.com",
    external: true,
  },
  {
    name: "ThinkSync Space",
    category: "Workspace & commercial real estate",
    description: "A digital marketplace that pairs flexible workspace discovery with professional consulting.",
    href: "/spaces",
  },
  {
    name: "Mumbai Snacks",
    category: "Coming soon",
    description: "An upcoming food venture inspired by Mumbai’s snack culture and authentic local flavours.",
    href: "https://mumbaisnacks.com",
    external: true,
  },
];

const values = [
  ["Trust & transparency", "Communicate clearly and build relationships people can rely on."],
  ["Customer first", "Start with what each customer needs from a workspace."],
  ["Innovation", "Use technology to simplify how people find and manage workspaces."],
  ["Quality & excellence", "Hold our services and customer experience to high standards."],
  ["Collaboration", "Work closely with partners to expand what businesses can access."],
  ["Sustainable growth", "Build long-term value for customers, partners, and communities."],
];

const benefits = [
  "Multiple workspace types in one marketplace",
  "Flexible short- and long-term options",
  "Clear workspace discovery and comparison",
  "Online booking and account management",
  "Personalised workspace recommendations",
  "Real estate and interior design consulting",
  "Options for individuals, startups, SMEs, and enterprises",
  "Opportunities for workspace owners and partners",
];

const container = "mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12";
const eyebrow = "font-caption text-xs font-bold uppercase tracking-[0.18em] text-[#a34326]";
const sectionHeading = "mt-2 text-4xl font-semibold leading-[1.02] tracking-tight sm:text-5xl";
const primaryButton = "inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-full bg-[#a34326] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#86351e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a34326]";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#fcf9f4] text-[#27221e]">
      <Header />
      <main>
        <section aria-labelledby="about-title" className={`${container} grid gap-9 pb-12 pt-8 sm:pt-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14 lg:pb-16 lg:pt-14`}>
          <div>
            <p className={eyebrow}>About ThinkSync Space</p>
            <h1 id="about-title" className="mt-4 text-[clamp(2.85rem,5.2vw,5.4rem)] font-semibold leading-[0.94] tracking-[-0.045em]">
              Connecting people, spaces <span className="text-[#a34326]">&amp; possibilities.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-stone-700">
              ThinkSync Space helps independent professionals, startups, and enterprises discover, compare, book, and manage workspaces that fit the way they work.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link href="/spaces" className={primaryButton}>
                Explore workspaces <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a href="#story" className="inline-flex min-h-12 items-center gap-2 font-semibold text-stone-800 underline-offset-4 hover:underline">
                Read our story <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="overflow-hidden rounded-[1.75rem] border border-[#eaded1] bg-white p-2 shadow-[0_16px_40px_-30px_rgba(74,38,20,0.45)]">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[1.3rem] bg-[#e8dbca] sm:aspect-[3/2]">
              <Image
                src="/about/mumbai-coworking.webp"
                alt="Illustration of professionals collaborating around a table in a Mumbai coworking studio"
                fill
                priority
                sizes="(min-width: 1280px) 620px, (min-width: 1024px) 52vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="flex items-center gap-2.5 px-3 py-3 text-sm font-semibold text-stone-700 sm:px-4">
              <MapPin aria-hidden="true" className="size-[18px] shrink-0 text-[#a34326]" />
              Starting in Mumbai, with a vision for India
            </figcaption>
          </figure>
        </section>

        <nav aria-label="On this page" className="border-y border-[#eaded1] bg-white/70">
          <ul className={`${container} flex flex-wrap gap-x-6 gap-y-1 py-2 sm:gap-x-9`}>
            {sections.map(([label, id]) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-flex min-h-11 items-center font-semibold text-stone-700 underline-offset-4 hover:text-[#a34326] hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section id="story" aria-labelledby="story-title" className={`${container} grid scroll-mt-36 gap-8 py-14 md:grid-cols-[1.1fr_0.9fr] md:items-start lg:gap-16 lg:py-20`}>
          <div>
            <p className={eyebrow}>Our story</p>
            <h2 id="story-title" className={sectionHeading}>From tradition to transformation</h2>
            <p className="mt-5 text-lg leading-relaxed text-stone-700">
              Our journey started with Hasmukh Sweets, where serving customers taught us the value of quality, authenticity, and lasting relationships.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-stone-700">
              We bring those same principles to ThinkSync Space. Starting in Mumbai, we’re bringing flexible workspace discovery, booking, and professional services together on one platform. We’re also preparing to introduce Mumbai Snacks, our next food venture.
            </p>
          </div>

          <aside aria-labelledby="founder-name" className="rounded-[1.75rem] border border-[#e7d6c5] bg-[#f5e9dc] p-6 sm:p-8">
            <div aria-hidden="true" className="grid size-16 place-items-center rounded-full bg-[#a34326] font-heading text-3xl font-semibold text-white">NS</div>
            <p className={`${eyebrow} mt-5`}>Our founder</p>
            <h3 id="founder-name" className="mt-1 text-3xl font-semibold tracking-tight">Mr. Nilesh Shah</h3>
            <p className="mt-1 font-semibold text-stone-700">Entrepreneur &amp; Founder, ThinkSync Space</p>
            <p className="mt-4 leading-relaxed text-stone-700">
              Drawing on his experience in the food industry, Nilesh is building a marketplace where providers and businesses can connect through technology, transparent information, and personalised support.
            </p>
          </aside>
        </section>

        <section aria-label="Our mission and vision" className="bg-[#203e32] text-white">
          <div className={`${container} grid gap-8 py-12 md:grid-cols-2 md:gap-12 lg:py-14`}>
            <div>
              <Target className="size-7 text-[#f2be9c]" aria-hidden="true" />
              <h2 className="mt-3 text-3xl font-semibold text-white">Our mission</h2>
              <p className="mt-2 max-w-xl text-lg leading-relaxed text-[#e5ede6]">
                Make professional, flexible workspaces easier to find and access through technology, partnerships, and personalised support.
              </p>
            </div>
            <div className="border-t border-white/20 pt-8 md:border-l md:border-t-0 md:pl-12 md:pt-0">
              <Handshake className="size-7 text-[#f2be9c]" aria-hidden="true" />
              <h2 className="mt-3 text-3xl font-semibold text-white">Our vision</h2>
              <p className="mt-2 max-w-xl text-lg leading-relaxed text-[#e5ede6]">
                Build one of India’s most trusted workspace marketplaces, where businesses, providers, consultants, and entrepreneurs can connect and grow together.
              </p>
            </div>
          </div>
        </section>

        <section id="solutions" aria-labelledby="solutions-title" className={`${container} scroll-mt-36 py-14 lg:py-20`}>
          <p className={eyebrow}>Workspace &amp; business solutions</p>
          <h2 id="solutions-title" className={sectionHeading}>Find a space that fits the way you work</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-700">
            From a desk for the day to a new headquarters, we connect businesses with workspace providers, property owners, and consultants.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map(([Icon, title, description, href]) => (
              <li key={title} className="rounded-2xl border border-[#eaded1] bg-white p-5">
                <Icon className="size-6 text-[#a34326]" aria-hidden="true" />
                <h3 className="mt-3 text-2xl font-semibold">
                  {href ? (
                    <Link href={href} className="inline-flex items-center gap-2 underline-offset-4 hover:text-[#a34326] hover:underline">
                      {title} <ArrowUpRight className="size-4 shrink-0 text-[#a34326]" aria-hidden="true" />
                    </Link>
                  ) : title}
                </h3>
                <p className="mt-1 leading-relaxed text-stone-700">{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="ventures" aria-labelledby="ventures-title" className="scroll-mt-36 border-y border-[#eaded1] bg-[#f5e9dc] py-14 lg:py-20">
          <div className={container}>
            <p className={eyebrow}>Our ventures</p>
            <h2 id="ventures-title" className={sectionHeading}>From Indian sweets to flexible workspaces</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {ventures.map(({ name, category, description, href, external }) => (
                <article key={name} className="flex flex-col rounded-[1.5rem] border border-[#e7d6c5] bg-[#fcf9f4] p-6">
                  <p className={eyebrow}>{category}</p>
                  <h3 className="mt-2 text-3xl font-semibold">{name}</h3>
                  <p className="mb-4 mt-2 leading-relaxed text-stone-700">{description}</p>
                  {external ? (
                    <a href={href} className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-[#a34326] underline-offset-4 hover:underline">
                      Explore {name} <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link href={href} className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-[#a34326] underline-offset-4 hover:underline">
                      Explore {name} <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="values" aria-labelledby="values-title" className={`${container} scroll-mt-36 py-14 lg:py-20`}>
          <p className={eyebrow}>Our values</p>
          <h2 id="values-title" className={sectionHeading}>What guides our work</h2>
          <dl className="mt-7 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(([title, description]) => (
              <div key={title} className="border-t border-[#e7d6c5] py-5">
                <dt className="font-heading text-2xl font-semibold">{title}</dt>
                <dd className="mt-1 leading-relaxed text-stone-700">{description}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 grid gap-5 rounded-[1.75rem] border border-[#eaded1] bg-white p-6 sm:p-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-8">
            <div>
              <PanelsTopLeft className="size-7 text-[#a34326]" aria-hidden="true" />
              <h3 className="mt-3 text-3xl font-semibold">Why choose ThinkSync Space?</h3>
            </div>
            <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5 text-stone-700">
                  <Check className="mt-1 size-4 shrink-0 text-[#2d5a3d]" aria-hidden="true" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="next-space-title" className="bg-[#a34326] text-white">
          <div className={`${container} flex flex-col items-start gap-5 py-10 lg:flex-row lg:items-center lg:justify-between lg:py-12`}>
            <div>
              <h2 id="next-space-title" className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Find your next workspace</h2>
              <p className="mt-3 text-lg text-[#fff1e6]">Think bigger. Work smarter. Grow together.</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/spaces" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-[#8a371f] transition-colors hover:bg-[#f5e9dc]">
                Explore workspaces <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/list-space" className="inline-flex min-h-12 items-center gap-2 font-semibold text-white underline-offset-4 hover:underline">
                List your space <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
