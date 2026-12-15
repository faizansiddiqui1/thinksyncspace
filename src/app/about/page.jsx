import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Building2, CalendarDays, Check,
  Compass,
} from "lucide-react";
import Header from "@/components/common/Header";
import AboutHero from "./AboutDetails";
import Footer from "@/app/components/Footer";

export const metadata = {
  title: "About ThinkSync Space",
  description:
    "Discover flexible workspaces, virtual offices, startup mentorship, networking, and business advisory services with ThinkSync Space.",
};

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
export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#fcf9f4] text-[#27221e]">
      <Header />
      <main className="[&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4">
        <AboutHero container={container} eyebrow={eyebrow} />

        <section id="vision" aria-labelledby="vision-title" className="border-y border-[#e8ddcd] bg-[#f3ece1]">
          <div className={`${container} grid gap-5 py-12 md:grid-cols-[1fr_2fr] md:items-center lg:py-14`}>
            <div>
              <div aria-hidden="true" className="h-0.5 w-12 bg-[#a34326]" />
              <h2 id="vision-title" className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Our Vision</h2>
            </div>
            <p className="max-w-3xl text-lg leading-relaxed text-stone-700">
              We believe the right workspace removes friction from doing business. By combining flexible office solutions with hands-on business services and community-driven networking, ThinkSync Space empowers businesses of every size to stay agile, stay connected, and focus on what they do best.
            </p>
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
              <Link href="/list-space" prefetch={false} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/60 px-5 py-3 font-semibold text-white transition-colors hover:bg-white/10">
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
