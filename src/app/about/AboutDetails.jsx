import { ChevronDown } from "lucide-react";

const offerings = [
  ["Flexible Workspaces & Amenities", "Private offices, shared workspaces, meeting rooms, and business event spaces equipped with full operational support, including reception services, mailroom handling, printing centers, stationery, telecommunications equipment, and food and beverage facilities."],
  ["Virtual Offices", "Establish a credible business presence with a professional address, GST registration, mailroom handling, reception support, and on-demand access to meeting rooms and telecommunications equipment without the overhead of a full-time physical office."],
  ["Startup Incubation & Mentorship", "Guided business incubation, mentorship, and advisory support to help early-stage ventures and growing companies navigate challenges and accelerate growth."],
  ["Business Networking & Events", "Curated business meetings, summits, special events, and promotional activities designed to foster meaningful connections, partnerships, and business development."],
  ["Accounting, Legal & Compliance Support", "End-to-end advisory services covering business setup, company registration, back-office accounting, regulatory compliance, and legal support."],
  ["Financial, IT & Design Advisory", "Access to a trusted network of specialists across financial and advisory services, interior design consulting, and IT consulting and support."],
];

export default function AboutDetails() {
  return (
    <details className="group mt-2">
      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-sm font-semibold text-[#a34326] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">Read More</span>
        <span className="hidden group-open:inline">Read Less</span>
        <ChevronDown aria-hidden="true" className="size-4 group-open:rotate-180" />
      </summary>
      <div className="mt-3 border-t border-[#eaded1] pt-5">
        <p className="leading-relaxed text-stone-700">
          More than just a place to work, ThinkSync Space is built to be a complete business ecosystem. Drawing from our core mission of workspace facilitation and business incubation, we support emerging enterprises, startups, and existing companies with the infrastructure, networks, and advisory resources they need to launch, operate, and scale.
        </p>
        <h2 className="mt-6 text-3xl font-semibold">What We Offer</h2>
        <dl className="mt-3 divide-y divide-[#eaded1]">
          {offerings.map(([title, description]) => (
            <div key={title} className="py-3">
              <dt className="font-semibold">{title}</dt>
              <dd className="mt-1 leading-relaxed text-stone-700">{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </details>
  );
}
