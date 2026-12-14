import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Building2, CalendarDays, Check,
  ChevronDown, Compass, Handshake, MapPin, Target,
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
  {
    icon: CalendarDays,
    title: "Book by the day or event",
    items: [
      ["Day passes", "Short-term access to a professional workspace."],
      ["Meeting rooms", "Space for meetings, interviews, and training."],
      ["Event spaces", "Venues for workshops, networking, and gatherings."],
    ],
  },
  {
    icon: Building2,
    title: "Find an office for your team",
    items: [
      ["Coworking spaces", "Flexible shared space for individuals and growing teams."],
      ["Private offices", "Dedicated space for privacy and focused work."],
      ["Managed offices", "Customised space with daily operational support."],
      ["Virtual offices", "Business addresses, mail handling, and registration support where applicable."],
    ],
  },
  {
    icon: Compass,
    title: "Plan your next move",
    items: [
      ["Commercial real estate", "Office search, leasing, and property advice.", "/real-estate"],
      ["Interior design & fit-outs", "Workspace planning, interiors, and execution support.", "/interior-design"],
      ["Custom workspace plans", "Options tailored to your team size, budget, and goals.", "/custom-plan"],
    ],
  },
];

const ventures = [
  {
    name: "Hasmukh Sweets",
    category: "Indian sweets & traditional food",
    description: "Traditional Indian sweets made for everyday moments and special celebrations.",
    href: "https://hasmukhsweets.com",
  },
  {
    name: "ThinkSync Space",
    category: "Workspace & commercial real estate",
    description: "A digital marketplace that pairs flexible workspace discovery with professional consulting.",
    href: "/spaces",
    featured: true,
  },
  {
    name: "Mumbai Snacks",
    category: "Coming soon",
    description: "An upcoming food venture inspired by Mumbai’s snack culture and authentic local flavours.",
    href: "https://mumbaisnacks.com",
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
const sectionHeading = "mt-2 text-pretty text-4xl font-semibold leading-[1.02] tracking-tight sm:text-5xl";
const primaryButton = "inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-full bg-[#a34326] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#86351e] focus-visible:outline-[#a34326]";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#fcf9f4] text-[#27221e]">
      <Header />
      <main className="[&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4">
        <section aria-labelledby="about-title" className={`${container} grid gap-7 pb-8 pt-6 sm:gap-10 sm:pb-12 sm:pt-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14 lg:pb-14 lg:pt-14`}>
          <div>
            <p className={eyebrow}>About ThinkSync Space</p>
            <h1 id="about-title" className="mt-3 text-[clamp(2.65rem,5.2vw,5.4rem)] font-semibold leading-[0.96] tracking-[-0.045em] sm:mt-4">
              Connecting people, spaces <span className="inline-block text-[#a34326]">&amp; possibilities.</span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-stone-700 sm:text-lg">
              ThinkSync Space helps independent professionals, startups, and enterprises discover, compare, book, and manage workspaces that fit the way they work.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 sm:mt-7 sm:gap-y-3">
              <Link href="/spaces" className={primaryButton}>
                Explore workspaces <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a href="#story" className="inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold text-stone-800 underline-offset-4 hover:text-[#a34326] hover:underline">
                Read our story <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="overflow-hidden rounded-[1.5rem] border border-[#eaded1] bg-white shadow-[0_16px_40px_-30px_rgba(74,38,20,0.45)] sm:rounded-[1.75rem]">
            <div className="relative aspect-[3/2] bg-[#e8dbca] lg:aspect-[1.42]">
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

        <nav aria-label="On this page" className="border-y border-[#eaded1] bg-[#f5ede2]">
          <ul className={`${container} grid grid-cols-2 gap-x-2 gap-y-1 py-2 sm:grid-cols-4`}>
            {sections.map(([label, id]) => (
              <li key={id}>
                <a href={`#${id}`} className="group flex min-h-11 items-center justify-between gap-1.5 rounded-lg px-2 text-sm font-semibold text-stone-800 transition-colors hover:bg-white hover:text-[#a34326] sm:px-3 sm:text-base">
                  {label}
                  <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-[#a34326] motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5" />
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

          <aside aria-labelledby="founder-name" className="rounded-[1.5rem] border border-[#e7d6c5] bg-[#f5e9dc] p-5 sm:p-8">
            <div className="flex items-center gap-4">
              <div aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-full bg-[#a34326] font-heading text-2xl font-semibold text-white sm:size-16 sm:text-3xl">NS</div>
              <div>
                <p className={eyebrow}>Our founder</p>
                <h3 id="founder-name" className="mt-1 text-3xl font-semibold leading-none tracking-tight">Mr. Nilesh Shah</h3>
              </div>
            </div>
            <p className="mt-4 font-semibold text-stone-700">Entrepreneur &amp; Founder, ThinkSync Space</p>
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
          <div className="mt-7 grid gap-4 md:grid-cols-3 lg:gap-5">
            {solutions.map(({ icon: Icon, title, items }) => (
              <div key={title} className="overflow-hidden rounded-[1.5rem] border border-[#eaded1] bg-white">
                <div className="flex items-center gap-3 border-b border-[#eaded1] bg-[#f5ede2] px-5 py-4 md:min-h-[6rem]">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-[#a34326]">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-2xl font-semibold leading-none">{title}</h3>
                </div>
                <ul className="divide-y divide-[#eaded1] px-5 py-1">
                  {items.map(([name, description, href]) => (
                    <li key={name}>
                      {href ? (
                        <Link href={href} className="group -mx-2 block rounded-lg px-2 py-3 hover:bg-[#fcf9f4] focus-visible:outline-offset-0">
                          <span className="flex items-center justify-between gap-2 font-semibold leading-snug text-[#a34326] group-hover:underline">
                            {name} <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                          </span>
                          <span className="mt-0.5 block text-sm leading-relaxed text-stone-700">{description}</span>
                        </Link>
                      ) : (
                        <div className="py-3">
                          <p className="font-semibold leading-snug">{name}</p>
                          <p className="mt-0.5 text-sm leading-relaxed text-stone-700">{description}</p>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="ventures" aria-labelledby="ventures-title" className="scroll-mt-36 border-y border-[#eaded1] bg-[#f5e9dc] py-14 lg:py-20">
          <div className={container}>
            <p className={eyebrow}>Our ventures</p>
            <h2 id="ventures-title" className={sectionHeading}>From Indian sweets to flexible workspaces</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {ventures.map(({ name, category, description, href, featured = false }) => (
                <article key={name} className={`flex flex-col rounded-[1.5rem] border p-6 ${featured ? "border-[#203e32] bg-[#203e32] text-white" : "border-[#e7d6c5] bg-[#fcf9f4]"}`}>
                  <p className={featured ? "font-caption text-xs font-bold uppercase tracking-[0.18em] text-[#f2be9c]" : eyebrow}>{category}</p>
                  <h3 className="mt-2 text-3xl font-semibold">{name}</h3>
                  <p className={`mb-4 mt-2 leading-relaxed ${featured ? "text-[#e5ede6]" : "text-stone-700"}`}>{description}</p>
                  {featured ? (
                    <Link href={href} className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 rounded-sm font-semibold text-white underline-offset-4 hover:underline">
                      Explore {name} <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  ) : (
                    <a href={href} className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 rounded-sm font-semibold text-[#a34326] underline-offset-4 hover:underline">
                      Explore {name} <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="values" aria-labelledby="values-title" className={`${container} grid scroll-mt-36 gap-8 py-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:gap-12 lg:py-20`}>
          <div>
            <p className={eyebrow}>Our values</p>
            <h2 id="values-title" className={sectionHeading}>What guides our work</h2>
            <dl className="mt-5 grid gap-x-8 sm:mt-7 sm:grid-cols-2">
              {values.map(([title, description]) => (
                <div key={title} className="border-t border-[#e7d6c5] py-3.5 sm:py-4">
                  <dt className="font-heading text-2xl font-semibold leading-tight">{title}</dt>
                  <dd className="mt-1 leading-relaxed text-stone-700">{description}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-[1.5rem] border border-[#dfe6dc] bg-[#edf1e9] p-6 sm:p-8">
            <h3 className="text-3xl font-semibold leading-none text-[#203e32]">Why choose ThinkSync Space?</h3>
            <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-1">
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
              <Link href="/spaces" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-[#8a371f] transition-colors hover:bg-[#f5e9dc] focus-visible:outline-white">
                Explore workspaces <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/list-space" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/60 px-5 py-3 font-semibold text-white transition-colors hover:bg-white/10">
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
