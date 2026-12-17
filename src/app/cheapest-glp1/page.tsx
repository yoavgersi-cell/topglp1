import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Trophy } from "lucide-react";
import { PROVIDERS, type Provider } from "@/data/providers";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DataChart } from "@/components/data-chart";
import { MedicalSources } from "@/components/medical-sources";
import { pageMetadata, breadcrumbSchema, articleSchema, faqSchema } from "@/lib/seo";
import type { Block } from "@/data/glp1-weight-loss-guide";

const REVIEWED = "2026-12-17";

export const metadata: Metadata = pageMetadata({
  title: "Cheapest GLP-1 Online 2026: Semaglutide From $69/mo, Ranked",
  description:
    "The cheapest ways to get GLP-1 online in 2026 — compounded semaglutide from $69/mo and tirzepatide from $119/mo, ranked by real monthly price with what's included.",
  path: "/cheapest-glp1",
});

// Cost-by-route chart — every figure verified. Branded list and maker self-pay
// come from NovoCare (Wegovy) and LillyDirect (Zepbound); compounded is the
// lowest flat price in our tracked provider set (Embody). See sources below.
const costByRouteChart: Extract<Block, { type: "chart" }> = {
  type: "chart",
  title: "What a month of GLP-1 costs by route (cash price, no insurance)",
  caption:
    "US monthly cash price at a maintenance dose, late 2026. Branded list price is the published pharmacy cash price — NovoCare lists Wegovy at $1,349.02 and LillyDirect lists Zepbound at $1,086.37 per fill — which most insured patients never actually pay. Maker self-pay is buying direct from the manufacturer: Wegovy pens run $349/mo through NovoCare; Zepbound vials run $449/mo through LillyDirect at the 7.5–15 mg maintenance tier (on-time 45-day refills required; the 2.5 mg starter dose is $299). Compounded is the lowest flat price in the telehealth programs we track (Embody: semaglutide $69/mo, tirzepatide $119/mo) — a pharmacy-prepared product, not an FDA-approved finished drug. Sources: NovoCare, LillyDirect, provider-reported.",
  prefix: "$",
  max: 1400,
  groups: ["Semaglutide (Wegovy)", "Tirzepatide (Zepbound)"],
  rows: [
    { label: "Branded list", values: [1349, 1086] },
    { label: "Maker self-pay", values: [349, 449] },
    { label: "Compounded", values: [69, 119] },
  ],
  alt:
    "Bar chart of US monthly cash price for a GLP-1 by route at a maintenance dose, late 2026. Branded pharmacy list price: semaglutide (Wegovy) $1,349, tirzepatide (Zepbound) $1,086. Manufacturer self-pay bought direct: Wegovy $349, Zepbound $449. Compounded via telehealth, the lowest price we track: semaglutide $69, tirzepatide $119. Compounded semaglutide is roughly 95% cheaper than the branded list price and about 80% cheaper than even manufacturer self-pay.",
};

const FAQS: { q: string; a: string }[] = [
  {
    q: "What is the cheapest GLP-1 you can get online?",
    a: "The cheapest route is compounded semaglutide through telehealth, which starts around $69/month in the programs we track — our top pick, Embody, lists a flat $69/month for compounded semaglutide and $119/month for compounded tirzepatide. That's a fraction of the branded cash price. The trade-off is that compounded medication is pharmacy-prepared and not an FDA-approved finished drug, so using a LegitScript-certified 503A pharmacy matters.",
  },
  {
    q: "How much does GLP-1 cost per month without insurance?",
    a: "It depends entirely on the route. Branded GLP-1 at pharmacy list price runs about $1,349/month for Wegovy and $1,086/month for Zepbound. Buying direct from the manufacturer's self-pay program drops that to about $349/month for Wegovy (NovoCare) and $299–$449/month for Zepbound vials by dose (LillyDirect). Compounded versions through telehealth are the cheapest, from roughly $69–$199/month. Run the GLP-1 cost calculator to estimate your own situation.",
  },
  {
    q: "Is compounded GLP-1 really cheaper than Wegovy or Zepbound?",
    a: "Yes — substantially. Compounded semaglutide from about $69/month is roughly 95% below Wegovy's $1,349 list price and about 80% below Wegovy's $349 NovoCare self-pay rate. The savings are real because a compounding pharmacy prepares the same active molecule rather than the brand manufacturer selling a finished, FDA-approved product. That price gap is the entire reason the online GLP-1 market exists — and it comes with real trade-offs covered in our compounded vs branded guide.",
  },
  {
    q: "What's the cheapest way to get brand-name Wegovy or Zepbound?",
    a: "If you specifically want the brand-name, FDA-approved drug, the cheapest cash route is the manufacturer's own self-pay program: NovoCare sells Wegovy pens for about $349/month (with an intro rate around $199 for the first fills), and LillyDirect sells Zepbound vials from about $299/month at the starter dose up to $449/month at maintenance. Both are far below pharmacy list price but still well above compounded. With insurance that covers GLP-1, a copay card can bring either down to around $25/month.",
  },
  {
    q: "Why is compounded semaglutide so much cheaper?",
    a: "Compounded semaglutide is prepared by a licensed compounding pharmacy rather than manufactured and marketed as a branded finished drug, so it skips the brand pricing, marketing and distribution markup. It uses the same active molecule found in Ozempic and Wegovy. The catch is that compounded products are not FDA-approved finished drugs and the rules around compounding GLP-1s tightened after the FDA declared the shortages resolved in 2025 — so a legitimate, accredited (503A) pharmacy and a licensed prescriber are essential.",
  },
  {
    q: "Is the cheapest GLP-1 program also the best?",
    a: "Not automatically — but on the fundamentals we can verify, our lowest-priced pick (Embody) also ranks first for value: flat $69/$119 pricing, free 1–2 day shipping and openly stated LegitScript / 503A credentials. Rock-bottom price is only worth it if the pharmacy is accredited, the prescriber is US-licensed and the pricing is transparent with no intro-then-hike trick. Programs that hide the ongoing rate behind a steep first-month discount can cost more over a year than a slightly higher flat price.",
  },
];

// Extract a sortable dollar figure from a spec string (first number found).
function priceValue(p: Provider): number {
  const src = `${p.specs.semaglutide} ${p.specs.startingPrice}`;
  const match = src.match(/\$(\d[\d,]*)/);
  if (match) return Number(match[1].replace(/,/g, ""));
  return 9999; // "varies" / branded → sort to the bottom
}

export default function CheapestGlp1Page() {
  const ranked = [...PROVIDERS].sort((a, b) => priceValue(a) - priceValue(b));

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleSchema({
              headline: "Cheapest GLP-1 Online 2026: Semaglutide From $69/mo, Ranked",
              description:
                "The cheapest ways to get GLP-1 online in 2026 — compounded semaglutide from $69/mo and tirzepatide from $119/mo, ranked by real monthly price with what's included.",
              path: "/cheapest-glp1",
              dateModified: REVIEWED,
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(FAQS)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Cheapest GLP-1", path: "/cheapest-glp1" },
            ]),
          ),
        }}
      />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Cheapest GLP-1", path: "/cheapest-glp1" }]} />

      <h1 className="font-serif text-4xl font-semibold text-foreground">Cheapest GLP-1 online in 2026</h1>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
        The lowest-cost route to GLP-1 is compounded semaglutide or tirzepatide through telehealth — a fraction of
        branded cash price. Here are the most affordable programs, ranked by real monthly price, with our top pick
        leading the way.
      </p>

      {/* Answer-box summary for AEO/GEO — the direct answer up top. */}
      <p className="mt-5 max-w-2xl border-l-2 border-primary/40 pl-4 text-base font-medium leading-relaxed text-foreground">
        The cheapest GLP-1 you can get online is <strong className="font-semibold">compounded semaglutide from about
        $69/month</strong> through telehealth — roughly 95% below Wegovy&rsquo;s $1,349 pharmacy list price. Brand-name
        Wegovy and Zepbound are cheapest through the makers&rsquo; own self-pay programs (about $349 and $299–$449/month),
        still far above compounded.
      </p>
      <p className="mt-3 text-xs text-muted">
        Last reviewed {REVIEWED} · Prices are provider-reported and change often. We may earn a commission.
      </p>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[620px] border-collapse text-sm">
          <thead>
            <tr className="bg-surface text-left">
              <th className="p-4 font-semibold text-muted">#</th>
              <th className="p-4 font-semibold text-muted">Program</th>
              <th className="p-4 font-semibold text-muted">Semaglutide</th>
              <th className="p-4 font-semibold text-muted">Tirzepatide</th>
              <th className="p-4 font-semibold text-muted">Type</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody>
            {ranked.map((p, i) => (
              <tr key={p.id} className={i % 2 === 0 ? "bg-background" : "bg-surface"}>
                <td className="p-4 align-middle font-bold text-muted">{i + 1}</td>
                <td className="p-4 align-middle">
                  <div className="flex items-center gap-2">
                    <div className="relative h-6 w-20">
                      <Image src={p.logo} alt={`${p.name} logo`} fill className="object-contain object-left" sizes="80px" />
                    </div>
                    {p.rank === 1 && <Trophy size={14} className="text-primary" />}
                  </div>
                </td>
                <td className="p-4 align-middle font-medium text-foreground">{p.specs.semaglutide}</td>
                <td className="p-4 align-middle text-foreground">{p.specs.tirzepatide}</td>
                <td className="p-4 align-middle text-muted">{p.specs.offeringType}</td>
                <td className="p-4 align-middle">
                  <a
                    href={p.affiliateUrl}
                    target="_blank"
                    rel="sponsored nofollow noopener"
                    className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary-dark"
                  >
                    View <ArrowUpRight size={12} />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="prose-body mt-12">
        <h2 className="font-serif text-2xl font-semibold text-foreground">The price gap, in one chart</h2>
        <p className="mt-3">
          The same two molecules — semaglutide and tirzepatide — cost wildly different amounts depending on how you buy
          them. At a maintenance dose, the branded pharmacy list price towers over the manufacturers&rsquo; own self-pay
          programs, and compounded telehealth sits far below both. This is why the cheapest route is almost always
          compounded.
        </p>
        <DataChart block={costByRouteChart} />
      </section>

      <section className="prose-body mt-10">
        <h2 className="font-serif text-2xl font-semibold text-foreground">Why compounded is the cheapest route</h2>
        <p>
          Branded GLP-1 (Wegovy, Zepbound) lists near $1,086–$1,349 a month without insurance. Compounded versions of
          the same molecules — semaglutide and tirzepatide — are prepared by compounding pharmacies and sold through
          telehealth for as little as $69–$119 a month. That&rsquo;s the entire reason the online GLP-1 market exists.
        </p>
        <p>
          Our top pick, <Link href="/reviews/embody" className="font-semibold text-primary underline">Embody</Link>,
          leads on price with flat $69/mo semaglutide and $119/mo tirzepatide, free 1–2 day shipping, and LegitScript-certified
          503A pharmacies. The trade-off with any compounded product is that it isn&rsquo;t an FDA-approved finished drug, so
          using a legitimate, accredited pharmacy matters — see our{" "}
          <Link href="/guides/compounded-vs-branded-glp1" className="font-semibold text-primary underline">
            compounded vs branded guide
          </Link>{" "}
          and{" "}
          <Link href="/guides/how-to-get-glp1-through-telehealth" className="font-semibold text-primary underline">
            how to get GLP-1 safely
          </Link>
          .
        </p>
        <p>
          Prefer the brand-name, FDA-approved drug? The cheapest cash route is the maker&rsquo;s own self-pay program —
          roughly $349/mo for Wegovy through NovoCare and $299–$449/mo for Zepbound vials through LillyDirect — still well
          above compounded, but far below pharmacy list price.
        </p>
        <p>
          Looking for one molecule specifically? See{" "}
          <Link href="/semaglutide-online" className="font-semibold text-primary underline">semaglutide online</Link>,{" "}
          <Link href="/tirzepatide-online" className="font-semibold text-primary underline">tirzepatide online</Link>, or the{" "}
          <Link href="/cheapest-tirzepatide" className="font-semibold text-primary underline">cheapest tirzepatide</Link>.
          Not sure what you&rsquo;d pay in your situation? Run the{" "}
          <Link href="/tools/glp1-cost-calculator" className="font-semibold text-primary underline">
            GLP-1 cost calculator
          </Link>
          .
        </p>
      </section>

      {/* FAQ */}
      <section id="faq" className="mt-14 scroll-mt-24 border-t border-border pt-8">
        <h2 className="font-serif text-2xl font-semibold text-foreground">Frequently asked questions</h2>
        <div className="mt-4 divide-y divide-border">
          {FAQS.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-foreground">
                <span>{f.q}</span>
                <span className="mt-1 shrink-0 text-primary transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <MedicalSources keys={["wegovy-pricing-2026", "lilly-direct-pricing"]} />
    </div>
  );
}
