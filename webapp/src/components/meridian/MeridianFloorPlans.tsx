import { useState } from "react";
import { MERIDIAN_PHONE_DISPLAY, MERIDIAN_PHONE_TEL } from "@/lib/contact";
import { formatRent, openingSpecial, residences } from "@/lib/leasing";

const layouts = residences.flatMap(({ beds, plans }) =>
  Array.from(new Set(plans.map(plan => plan.illustration)), id => ({
    src: `/images/floor-plan-${id}.png`,
    label: plans.filter(plan => plan.illustration === id).map(plan => plan.name).join(" and "),
    beds,
  }))
);

export default function MeridianFloorPlans() {
  const [active, setActive] = useState(layouts[0]);

  return (
    <section id="floorplans" aria-labelledby="plans-heading" className="pt-10 pb-20 lg:py-20 bg-cloud-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-4 mb-5">
          <div className="w-8 h-px bg-zenith-gold" />
          <span className="font-montserrat font-medium text-xs tracking-[0.25em] uppercase text-meridian-charcoal">
            Residence Collection
          </span>
        </div>
        <div className="mb-7 lg:mb-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <h2 id="plans-heading" className="font-montserrat font-extrabold text-[clamp(1.35rem,7vw,2.25rem)] leading-tight lg:text-5xl text-meridian-charcoal">
            Floor Plans &amp; Pricing
          </h2>
          <p className="border-l-2 border-zenith-gold pl-5 text-coastal-navy font-semibold">
            <span className="block font-montserrat text-xs uppercase tracking-widest mb-1">Opening special</span>
            {openingSpecial}
          </p>
        </div>
        <div className="grid lg:grid-cols-2 gap-10 xl:gap-16 items-start">
          <div>
            <table className="w-full table-fixed text-sm sm:text-base text-right tabular-nums text-meridian-charcoal">
              <caption className="sr-only">Starting monthly base rents by bedroom count and plan</caption>
              <thead className="text-[11px] sm:text-xs font-montserrat uppercase tracking-wide">
                <tr>
                  <th scope="col" className="pl-2 sm:pl-4 text-left pb-3">Plan</th>
                  <th scope="col" className="w-[19%] pb-3 text-center">Sq. ft.</th>
                  <th scope="col" className="w-[32%] pb-3 pr-2 sm:pr-4">From / month</th>
                </tr>
              </thead>
              {residences.map(({ beds, baths, plans }) => (
                <tbody key={beds}>
                  <tr>
                    <th scope="rowgroup" colSpan={3} className="px-4 py-3 text-left bg-meridian-charcoal text-cloud-white font-montserrat font-semibold">
                      {beds} {beds === 1 ? "bedroom" : "bedrooms"} · {baths} {baths === 1 ? "bath" : "baths"}
                    </th>
                  </tr>
                  {plans.map(plan => (
                    <tr key={plan.code} className="border-b border-border">
                      <th scope="row" className="text-left pl-2 sm:pl-4 py-3 font-medium">{plan.name}</th>
                      <td className="text-center">{plan.sqft.toLocaleString("en-US")}</td>
                      <td className="pr-2 sm:pr-4 font-semibold">{formatRent(plan.rent)}</td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
            <p className="mt-5 text-sm leading-relaxed text-meridian-charcoal">
              Monthly base rents are shown before the special. Premiums may apply for floor, view, location or garage.
              Call <a className="font-semibold underline underline-offset-4 whitespace-nowrap" href={MERIDIAN_PHONE_TEL}>{MERIDIAN_PHONE_DISPLAY}</a> for availability and pricing.
            </p>
            <a href="#contact" className="inline-block mt-6 font-montserrat font-bold text-xs tracking-widest uppercase px-6 py-3.5 bg-zenith-gold text-coastal-navy rounded hover:brightness-105">
              Inquire Now
            </a>
          </div>
          <figure>
            <img className="w-full aspect-square object-contain bg-muted" src={active.src} alt={`Sample ${active.beds}-bedroom layout for ${active.label}`} loading="lazy" />
            <div className="grid grid-cols-5 gap-2 mt-4">
              {layouts.map(layout => (
                <button key={layout.src} type="button" aria-label={`Show ${layout.label}`}
                  aria-pressed={active === layout} onClick={() => setActive(layout)}
                  className="border-2 border-transparent aria-pressed:border-coastal-navy hover:border-zenith-gold">
                  <img src={layout.src} loading="lazy" alt="" className="w-full aspect-square" />
                </button>
              ))}
            </div>
            <figcaption className="mt-3 text-sm text-meridian-charcoal" aria-live="polite">
              <strong>{active.label}</strong> · Sample {active.beds}-bedroom layout. Actual layouts may vary.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
