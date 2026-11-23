// ─────────────────────────────────────────────────────────────────────────────
// Pillar: "Semaglutide for Weight Loss — the complete 2026 guide"
//
// Buyer-intent mega-guide for the biggest query in the category ("semaglutide"
// ~673K/mo; our single most buried keyword). Complements, not duplicates, the
// clinical /medications/semaglutide reference and the /semaglutide-online
// provider list: this is the results-cost-how-to-get-it-and-who-to-get-it-from
// guide, with the oral-vs-injection angle (a surging 2026 topic) and a top-
// providers block. Every clinical/price figure traces to a source key.
// ─────────────────────────────────────────────────────────────────────────────

import type { Block, GuideSection } from "./glp1-weight-loss-guide";

export type { Block, GuideSection };

export const SEMA_REVIEWED = "2026-11-23";

export const SEMA_META = {
  path: "/semaglutide-weight-loss",
  title: "Semaglutide for Weight Loss: Results, Cost & How to Get It (2026)",
  description:
    "Semaglutide — Ozempic, Wegovy, the new oral pill and compounded — for weight loss. What the trials really show (~15%), the full response data, what it costs, how to get it, and the top providers.",
  h1: "Semaglutide for weight loss: the complete 2026 guide",
  dek:
    "Semaglutide is the most-used weight-loss medication in the world — the molecule in Ozempic, Wegovy, the new oral Wegovy pill and compounded versions. Here's the honest, cited guide to how well it works (with the full response data, not just the average), what it costs, how to get it safely, and who we rate highest.",
  readTime: "40 min read",
};

export const SEMA_SECTIONS: GuideSection[] = [
  {
    id: "overview",
    heading: "The short version, up front",
    summary:
      "Semaglutide is a GLP-1 medication sold as Wegovy (for weight) and Ozempic (for diabetes), now also as a once-daily oral Wegovy pill, and as compounded versions through telehealth. In the pivotal STEP 1 trial it produced about 15% average weight loss over 68 weeks — but the average hides a wide range, and this guide shows the full distribution. It works while you take it, costs anywhere from about $69/month compounded to ~$1,349/month at brand list, and needs a prescription.",
    blocks: [
      {
        type: "keytakeaways",
        items: [
          "**It works well — about 15% on average.** In the STEP 1 trial, semaglutide 2.4 mg produced roughly **14.9% mean weight loss** over 68 weeks. But the average hides a wide spread: about **86%** lose ≥5%, **69%** lose ≥10%, **51%** lose ≥15%, and ~**32%** lose ≥20%.",
          "**One molecule, several names.** Semaglutide is sold as **Wegovy** (FDA-approved for weight management), **Ozempic** (approved for type 2 diabetes), a once-daily **oral Wegovy** pill (approved late 2025), and as **compounded semaglutide** through telehealth.",
          "**Cost ranges hugely.** Compounded semaglutide runs from about **$69/month**; brand Wegovy self-pay is around **$349/month** (injection) or **$149–$299/month** (oral pill, by dose) through NovoCare; retail list is about **$1,349/month**.",
          "**It does more than weight.** In the SELECT trial, semaglutide cut major cardiovascular events by about **20%** in adults with heart disease and obesity — a benefit tirzepatide hasn't yet matched in outcome data.",
          "**It's ongoing treatment, not a cure.** Stop it and most of the weight returns — about two-thirds regained within a year of stopping. Plan for maintenance from the start.",
        ],
      },
      {
        type: "p",
        text: "Semaglutide is the drug that started the modern weight-loss revolution. It's the active molecule in Ozempic and Wegovy, the medications that turned 'GLP-1' into a household word — and it's still the most-prescribed and most-studied weight-loss drug in the world. If you've been researching how to lose weight with medication, semaglutide is almost certainly where you started, and for most people it's where the real decision begins.",
      },
      {
        type: "p",
        text: "This guide is the complete, honest answer to the questions that follow: how well does semaglutide actually work (with the real distribution of results, not just the headline average), what does it cost now that there's a pill as well as an injection, how do you get it without getting scammed, what are the side effects really like, and who should you actually get it from. We've written it the way we write everything here — with the real trial numbers, the real 2026 prices, the trade-offs stated plainly, and no pretending the drug is magic or risk-free.",
      },
      {
        type: "callout",
        title: "A note on what this guide is — and isn't",
        text: "This is an independent, evidence-based guide to help you make an informed decision. It is not medical advice and can't replace a licensed clinician who knows your history. Semaglutide isn't right for everyone, and only a prescriber can decide whether it's right for you.",
      },
      {
        type: "p",
        text: "For the wider picture see our [complete GLP-1 weight-loss guide](/glp1-weight-loss-guide); for the clinical reference on the molecule, our [semaglutide medication page](/medications/semaglutide); and if you're weighing it against the stronger drug, our [tirzepatide guide](/tirzepatide-weight-loss) and [semaglutide vs tirzepatide comparison](/vs/semaglutide-vs-tirzepatide).",
      },
    ],
  },

  {
    id: "names",
    heading: "Ozempic, Wegovy, oral Wegovy, compounded — what's the difference?",
    summary:
      "They're all semaglutide. Wegovy is FDA-approved for weight loss (as an injection and now a daily pill); Ozempic is approved for type 2 diabetes; compounded semaglutide is pharmacy-prepared and sold through telehealth, usually the cheapest route. Same active molecule; what differs is the label, the FDA approval, the form, the price, and how you get it.",
    blocks: [
      {
        type: "p",
        text: "The most confusing thing about semaglutide is that it goes by several names, and people assume they're different drugs. They're not — Ozempic, Wegovy, the oral Wegovy pill, and compounded semaglutide are all the same active molecule. What differs is the branding, what the FDA approved each for, the form, the price, and how you obtain it.",
      },
      {
        type: "h3",
        text: "Wegovy — the weight-loss brand",
      },
      {
        type: "p",
        text: "Wegovy is Novo Nordisk's brand of semaglutide approved specifically for chronic weight management, in adults with obesity (BMI 30+) or overweight (27+) with a weight-related condition. It's the version you take for weight loss through the official branded route. It comes as a once-weekly injection and, since late 2025, as a once-daily oral tablet.",
      },
      {
        type: "h3",
        text: "Ozempic — the diabetes brand",
      },
      {
        type: "p",
        text: "Ozempic is the same molecule approved for type 2 diabetes rather than weight loss. Because it's identical semaglutide, people with diabetes who take Ozempic often lose significant weight too — which is why 'Ozempic weight loss' became such a common search even though weight loss isn't its official indication. If you don't have diabetes, the weight-loss route is Wegovy (or compounded), not Ozempic.",
      },
      {
        type: "h3",
        text: "Oral Wegovy — the new pill",
      },
      {
        type: "p",
        text: "In late 2025 the FDA approved a once-daily oral Wegovy tablet (semaglutide, in 1.5, 4, 9 and 25 mg strengths) for weight management — the first oral GLP-1 for weight loss. In its pivotal OASIS 4 trial, the 25 mg pill produced about 16.6% mean weight loss in adherent participants over 64 weeks, in the same ballpark as the injection. It's a genuine option for the needle-averse, with its own pricing (below). We cover the oral vs injection choice in depth later in this guide.",
      },
      {
        type: "h3",
        text: "Compounded semaglutide — the telehealth route",
      },
      {
        type: "p",
        text: "Compounded semaglutide is prepared by a compounding pharmacy rather than manufactured as a finished branded product. It's what most telehealth weight-loss programs dispense, and it's usually the cheapest route — often a fraction of the brand price. The caveat: compounded medications are not individually FDA-approved finished drugs, and the rules tightened after the FDA declared the semaglutide shortage resolved. See our [compounded vs branded guide](/guides/compounded-vs-branded-glp1).",
      },
      {
        type: "table",
        caption: "The ways to get semaglutide",
        headers: ["Name", "FDA-approved for", "Form", "Relative cost"],
        rows: [
          ["Wegovy (injection)", "Chronic weight management", "Once-weekly injection", "$$$ (brand)"],
          ["Oral Wegovy", "Chronic weight management", "Once-daily pill", "$$ (brand, by dose)"],
          ["Ozempic", "Type 2 diabetes", "Once-weekly injection", "$$$ (brand)"],
          ["Compounded semaglutide", "Not a finished-drug approval", "Injection (telehealth)", "$ (lowest)"],
        ],
      },
      {
        type: "callout",
        title: "The practical takeaway",
        text: "Want the FDA-approved finished product and can afford it (or have coverage)? Wegovy — injection or the new pill. Want the lowest price and comfortable with compounded medication from a legitimate telehealth provider? Compounded semaglutide is usually far cheaper. Either way it's the same molecule doing the same thing in your body.",
      },
    ],
  },

  {
    id: "how-it-works",
    heading: "How semaglutide works",
    summary:
      "Semaglutide mimics GLP-1, a gut hormone that signals fullness to the brain, slows stomach emptying, and quiets the constant pull toward food ('food noise'). While you take it, appetite is pharmacologically turned down, so eating less feels effortless rather than like a daily fight. It manages appetite while present; it doesn't permanently reset it — which is why the weight returns if you stop.",
    blocks: [
      {
        type: "p",
        text: "Understanding how semaglutide works explains both why it's so effective and why it isn't permanent. The short version: it borrows one of your body's own appetite hormones and amplifies it, far beyond what your body produces on its own.",
      },
      {
        type: "p",
        text: "Semaglutide is a GLP-1 receptor agonist — it mimics glucagon-like peptide-1, a hormone your gut releases after eating. GLP-1 tells your brain you're full, slows how fast your stomach empties, and quiets the background mental chatter about food that many people with obesity describe as 'food noise.' While semaglutide is in your system, that signal is turned up and held there, so you feel full faster and for longer and think about food far less. Eating less stops feeling like willpower and starts feeling automatic.",
      },
      {
        type: "p",
        text: "The catch is built into the mechanism: semaglutide manages your appetite while you take it. It doesn't permanently rewire your set point. The appetite suppression is an active, ongoing effect of an active, ongoing medication — which is exactly why stopping leads to regain, and why the drug is best understood as a treatment for a chronic condition rather than a course you finish. For the deeper mechanism, see our guide to [how GLP-1 medications work](/guides/how-glp1-medications-work).",
      },
    ],
  },

  {
    id: "results",
    heading: "How well it works: the real distribution",
    summary:
      "The headline is ~15% average weight loss (STEP 1, 68 weeks) — but the average hides a wide range. About 86% of people lose at least 5%, 69% lose at least 10%, half lose 15% or more, and roughly a third lose 20% or more. Semaglutide also cut major cardiovascular events by about 20% in the SELECT trial. It's a highly effective drug — just not a single predictable number.",
    blocks: [
      {
        type: "p",
        text: "Semaglutide's reputation rests on real numbers from large trials. But most guides quote only the average, which is the least useful figure — because nobody loses 'the average.' Here's what the distribution actually looks like.",
      },
      {
        type: "p",
        text: "In the pivotal STEP 1 trial — adults with obesity, without diabetes, 68 weeks at the 2.4 mg weekly dose — semaglutide produced a mean weight loss of about **14.9%**. But that average is the midpoint of a wide range. The trial reported exactly what share of people hit each milestone, and that's the information you actually want.",
      },
      {
        type: "chart",
        title: "Semaglutide vs placebo: who reaches each milestone (STEP 1)",
        caption: "Source: STEP 1 (Wilding et al., NEJM 2021), 68 weeks. Percentages are approximate.",
        unit: "%",
        max: 100,
        groups: ["Semaglutide 2.4 mg", "Placebo + lifestyle"],
        rows: [
          { label: "≥ 5%", values: [86, 32] },
          { label: "≥ 10%", values: [69, 12] },
          { label: "≥ 15%", values: [51, 5] },
          { label: "≥ 20%", values: [32, 2] },
        ],
        alt: "Bar chart of STEP 1 results. On semaglutide 2.4 mg, about 86% of people lost at least 5% of body weight, 69% at least 10%, 51% at least 15%, and 32% at least 20% — versus roughly 32%, 12%, 5%, and 2% on placebo plus lifestyle.",
      },
      {
        type: "p",
        text: "Read that chart and the real picture emerges. The large majority — about 86% — lose at least a clinically meaningful 5%. More than two-thirds cross 10%. Right around half reach 15% or more. And about a third of people lose 20% or more of their body weight on semaglutide alone — a transformational result. The placebo bars (everyone got lifestyle support) show how much of this is the drug: only ~12% on placebo reached 10%, and ~2% reached 20%.",
      },
      {
        type: "callout",
        title: "The number nobody quotes",
        text: "About 14% of people on semaglutide didn't reach even 5% in STEP 1 — roughly 1 in 7. That doesn't mean the drug 'doesn't work'; it means response varies. If you want the full picture of who responds and how to improve your odds, see our guide to how much weight you'll actually lose on a GLP-1.",
      },
      {
        type: "h3",
        text: "Beyond the scale: the heart benefit",
      },
      {
        type: "p",
        text: "Semaglutide's other headline is cardiovascular. In the large SELECT trial, semaglutide reduced major cardiovascular events (heart attack, stroke, cardiovascular death) by about **20%** in adults with established heart disease and overweight or obesity — the first weight-loss drug to prove it protects the heart in an outcomes trial. It also improves blood sugar, blood pressure and cholesterol. This cardiovascular-outcomes evidence is something even tirzepatide hasn't yet matched, and it's a genuine point in semaglutide's favor. More in our guide to [GLP-1 beyond weight loss](/glp1-beyond-weight-loss).",
      },
    ],
  },

  {
    id: "vs-tirzepatide",
    heading: "Semaglutide vs tirzepatide: which should you choose?",
    summary:
      "For raw weight loss, tirzepatide wins — in the head-to-head SURMOUNT-5 trial it produced about 20% versus semaglutide's ~14%. But semaglutide is highly effective, has the longest track record and proven cardiovascular benefit, is often cheaper or more available, and now comes as a pill. The best choice depends on your goals, tolerance, budget and whether heart protection matters.",
    blocks: [
      {
        type: "p",
        text: "The question almost everyone asks: should I take semaglutide or tirzepatide (Zepbound/Mounjaro)? Unusually, we don't have to guess — they were tested head-to-head.",
      },
      {
        type: "p",
        text: "In the SURMOUNT-5 trial, tirzepatide produced **greater average weight loss than semaglutide — roughly 20% versus about 14%** over 72 weeks. For the single question 'which takes off more weight,' tirzepatide is the clearer answer. So if maximum weight loss is your only priority and cost and tolerance allow, tirzepatide has the edge.",
      },
      {
        type: "table",
        caption: "Semaglutide vs tirzepatide at a glance",
        headers: ["", "Semaglutide", "Tirzepatide"],
        rows: [
          ["Brands", "Wegovy, Ozempic", "Zepbound, Mounjaro"],
          ["Mechanism", "GLP-1 only", "Dual GLP-1 + GIP"],
          ["Mean weight loss (pivotal)", "~14.9% (STEP 1)", "~15–21% (SURMOUNT-1)"],
          ["Head-to-head (SURMOUNT-5)", "~14%", "~20% (greater)"],
          ["Cardiovascular-outcomes data", "Yes — ~20% risk cut (SELECT)", "Not yet proven in outcomes"],
          ["Oral pill available", "Yes (oral Wegovy)", "Not yet"],
        ],
      },
      {
        type: "p",
        text: "But weight loss isn't the only factor, and semaglutide remains an excellent choice for many people. It has the longest track record, the proven ~20% cardiovascular risk reduction (which tirzepatide lacks in outcome data), an available oral pill for the needle-averse, and it's often cheaper or easier to access. Some people also tolerate it better. The right drug is the one you can afford, access, tolerate and stay on — and for a lot of people that's semaglutide. Our full [semaglutide vs tirzepatide comparison](/vs/semaglutide-vs-tirzepatide) goes deeper.",
      },
    ],
  },

  {
    id: "who-its-for",
    heading: "Who semaglutide is for — and who it isn't",
    summary:
      "Wegovy is approved for adults with a BMI of 30+, or 27+ with a weight-related condition (high blood pressure, type 2 diabetes, high cholesterol, sleep apnea). It isn't for people chasing a few vanity pounds, those pregnant or planning pregnancy, or anyone with certain thyroid-cancer or pancreatitis history. A clinician confirms candidacy.",
    blocks: [
      {
        type: "p",
        text: "Semaglutide is a serious medication for a medical problem, not a cosmetic shortcut. Here's who it's designed for, and who should steer clear.",
      },
      {
        type: "h3",
        text: "You may be a candidate if…",
      },
      {
        type: "ul",
        items: [
          "You have a **BMI of 30 or higher** (obesity), or a **BMI of 27 or higher** with a weight-related condition — high blood pressure, type 2 diabetes, high cholesterol, obstructive sleep apnea, or similar, and",
          "Diet and lifestyle changes alone haven't been enough to reach or maintain a healthier weight — which is the norm, not a personal failing.",
        ],
      },
      {
        type: "p",
        text: "Check your number first with our [BMI and eligibility checker](/tools/am-i-eligible-for-glp1), and read the full criteria in [do you qualify for GLP-1](/guides/do-you-qualify-for-glp1).",
      },
      {
        type: "h3",
        text: "It's probably not for you if…",
      },
      {
        type: "ul",
        items: [
          "You want to lose a few 'vanity' pounds rather than treat clinical excess weight — responsible providers won't prescribe it for that.",
          "You're **pregnant, planning pregnancy, or breastfeeding** — semaglutide isn't used in pregnancy.",
          "You have a personal or family history of **medullary thyroid carcinoma** or **MEN 2** — it carries a boxed warning and is contraindicated.",
          "You have a history of **pancreatitis** or certain other conditions — these need careful clinician judgment.",
        ],
      },
      {
        type: "callout",
        title: "The honest gatekeeping point",
        text: "A good provider screens you before prescribing — that's a feature, not a hurdle. If a service hands you semaglutide with no real medical review, that's a red flag about the provider, not a convenience.",
      },
    ],
  },

  {
    id: "cost",
    heading: "What semaglutide costs in 2026",
    summary:
      "Cost depends entirely on the route. Compounded semaglutide runs from about $69/month. Brand Wegovy self-pay through NovoCare is about $349/month for the injection and $149–$299/month for the oral pill by dose. Retail list is around $1,349/month before insurance. Coverage for weight loss is improving but still patchy.",
    blocks: [
      {
        type: "p",
        text: "Price is where the versions of semaglutide diverge most — from under $70 a month to over a thousand, for the same molecule. These are the figures as of late 2026; always confirm current pricing, because it moves (NovoCare's intro offers in particular are time-limited).",
      },
      {
        type: "h3",
        text: "Compounded — usually the cheapest",
      },
      {
        type: "p",
        text: "Through legitimate telehealth programs, compounded semaglutide is the lowest-cost route — starting around **$69/month** with the flat-priced value leaders we track, and commonly in the low-to-mid hundreds elsewhere. This is why so many people access semaglutide through telehealth. The trade-off is that it's compounded, not the FDA-approved finished product.",
      },
      {
        type: "h3",
        text: "Brand Wegovy — injection and pill",
      },
      {
        type: "p",
        text: "For branded Wegovy, Novo Nordisk's NovoCare self-pay pricing (late 2026) is about **$349/month for the injection** at all doses (with an introductory ~$199 for an eligible new patient's first fills), and about **$149 (1.5 mg), $199 (4 mg) and $299 (9 and 25 mg) for the oral pill**. At full retail list, before insurance or savings, branded semaglutide runs about **$1,349/month**. So the self-pay programs have made the brand far cheaper than list — though still above most compounded options.",
      },
      {
        type: "chart",
        title: "Semaglutide monthly cost by route (self-pay, late 2026)",
        caption: "Compounded = value-leading telehealth. Wegovy = NovoCare self-pay. List = retail before insurance. Confirm current pricing; intro offers are time-limited.",
        prefix: "$",
        unit: "",
        max: 1400,
        groups: ["Approx. monthly cost"],
        rows: [
          { label: "Compounded", values: [69] },
          { label: "Oral Wegovy (low dose)", values: [149] },
          { label: "Wegovy injection", values: [349] },
          { label: "Retail list", values: [1349] },
        ],
        alt: "Bar chart of semaglutide monthly cost by route: compounded about $69, oral Wegovy from about $149, Wegovy injection about $349 self-pay, and retail list about $1,349. Compounded is by far the cheapest; the brand self-pay programs sit well below retail list.",
      },
      {
        type: "h3",
        text: "Insurance",
      },
      {
        type: "p",
        text: "Coverage for weight-loss medication is improving but inconsistent — many plans cover semaglutide for diabetes (Ozempic) more readily than for weight loss (Wegovy), and some don't cover weight-loss drugs at all. With coverage, your copay can be far below any cash price; without it, compounded is usually most affordable. See our [cost and insurance guide](/guides/glp1-cost-and-insurance) and [cheapest GLP-1 options](/cheapest-glp1).",
      },
      {
        type: "callout",
        title: "Don't let price push you somewhere dangerous",
        text: "The gap between compounded and brand is real and legitimate — but it should never push you toward an unregulated 'research peptide' seller. Cheap semaglutide from a legitimate, clinician-backed telehealth pharmacy is reasonable; 'semaglutide' from an anonymous online vial shop is a serious safety risk.",
      },
    ],
  },

  {
    id: "oral-vs-injection",
    heading: "Oral Wegovy pill vs the injection",
    summary:
      "The new oral Wegovy pill offers similar weight loss to the injection (about 16.6% in adherent OASIS 4 participants at the top dose) without needles, and its lower doses are cheaper self-pay. The injection is once-weekly versus the pill's daily dosing with strict take-on-an-empty-stomach rules. Choose the pill for needle-free convenience; the injection for weekly simplicity and the longest track record.",
    blocks: [
      {
        type: "p",
        text: "Now that semaglutide comes as both a weekly injection and a daily pill, a lot of people are asking which to choose — a genuinely new 2026 question. Here's the honest comparison.",
      },
      {
        type: "h3",
        text: "Effectiveness",
      },
      {
        type: "p",
        text: "They're in the same ballpark. The oral Wegovy pill's pivotal OASIS 4 trial showed about **16.6% mean weight loss** in adherent participants at the 25 mg dose over 64 weeks, comparable to the injection's ~15% in STEP 1. For most people, effectiveness isn't the deciding factor between them.",
      },
      {
        type: "h3",
        text: "Convenience and dosing",
      },
      {
        type: "p",
        text: "This is the real trade-off. The injection is **once a week**, which many find simpler. The pill is **once a day**, and oral semaglutide has strict rules to be absorbed properly: take it on an empty stomach with a small sip of water, and wait before eating, drinking or taking other medicine. Miss the routine and absorption drops. So the pill removes the needle but adds a daily discipline.",
      },
      {
        type: "table",
        caption: "Oral Wegovy vs Wegovy injection",
        headers: ["", "Oral Wegovy (pill)", "Wegovy injection"],
        rows: [
          ["Weight loss", "~16.6% (OASIS 4, adherent)", "~14.9% (STEP 1)"],
          ["Dosing", "Once daily, empty stomach", "Once weekly"],
          ["Needles", "None", "Yes (self-injection)"],
          ["Self-pay (NovoCare)", "~$149–$299/mo by dose", "~$349/mo"],
          ["Track record", "New (2025)", "Longest"],
        ],
      },
      {
        type: "callout",
        title: "Which to pick",
        text: "Choose the oral pill if avoiding needles matters most and you can keep a strict daily, empty-stomach routine — and note the lower doses are cheaper self-pay. Choose the injection for once-weekly simplicity and the longest track record. Both are real Wegovy; it's a form-and-routine decision, not a 'which works' one.",
      },
      {
        type: "p",
        text: "For the wider oral-GLP-1 landscape, including the pills coming from other makers, see our [GLP-1 pills guide](/glp1-pills).",
      },
    ],
  },

  {
    id: "how-to-get",
    heading: "How to get semaglutide safely",
    summary:
      "Three legitimate routes: a telehealth program (usually compounded, lowest cost), your own doctor plus a pharmacy for branded Wegovy/Ozempic (best with insurance), or NovoCare self-pay for brand Wegovy (injection or pill). All require a real prescription after a medical review. Avoid anonymous 'research peptide' sellers entirely — that's the one genuinely dangerous route.",
    blocks: [
      {
        type: "p",
        text: "Getting semaglutide legitimately is straightforward, and there's one route to avoid entirely.",
      },
      {
        type: "h3",
        text: "Route 1: a telehealth program (most common)",
      },
      {
        type: "p",
        text: "Complete an online intake, a licensed clinician reviews it and, if appropriate, prescribes, and the medication — usually compounded semaglutide — ships to you. Fully online, generally cheapest, fast. Quality varies between providers, which is why we rate them; our [top picks are below](#top-providers), and you can compare the field on [best GLP-1 providers](/best-glp1-providers) or [buy semaglutide online, compared](/semaglutide-online).",
      },
      {
        type: "h3",
        text: "Route 2: your doctor and a pharmacy (branded)",
      },
      {
        type: "p",
        text: "For branded Wegovy or Ozempic — the FDA-approved finished product — your own doctor (or a telehealth service that prescribes brand) writes a prescription you fill at a pharmacy. Best if you have insurance that covers it, since your copay may beat every cash price.",
      },
      {
        type: "h3",
        text: "Route 3: NovoCare self-pay (brand Wegovy)",
      },
      {
        type: "p",
        text: "Novo Nordisk sells Wegovy self-pay directly through NovoCare Pharmacy — the real branded injection or pill, at the prices above, without needing insurance. Your prescriber sends the prescription to NovoCare, which sets up your account and ships it. A legitimate middle path: real brand, cheaper than retail list, though still pricier than compounded.",
      },
      {
        type: "h3",
        text: "The route to avoid: 'research' semaglutide",
      },
      {
        type: "p",
        text: "Sellers offer 'research-grade semaglutide' or 'semaglutide peptides' online, no prescription, often labeled 'not for human consumption' as a legal shield. Avoid completely — it's an unregulated product of unknown purity, dose and sterility, with no clinician and no recourse, strictly more dangerous than a prescription. Our [provider safety check](/tools/glp1-provider-safety-check) helps you vet a service.",
      },
      {
        type: "callout",
        title: "The one rule that keeps you safe",
        text: "Every legitimate route involves a real prescription after a real medical review by a licensed clinician. If a seller skips that, walk away — no matter how cheap or convenient it looks.",
      },
    ],
  },

  {
    id: "side-effects",
    heading: "Side effects and how to manage them",
    summary:
      "The most common semaglutide side effects are gastrointestinal — nausea, diarrhea, constipation, vomiting — usually mildest with slow dose increases and often easing over time. Rare but serious risks include pancreatitis and gallbladder problems, plus a boxed warning about thyroid tumors seen in animals. Slow titration, smaller meals and staying hydrated help most people tolerate it.",
    blocks: [
      {
        type: "p",
        text: "Semaglutide is effective, but it's not side-effect-free. Going in informed is how you tolerate it well.",
      },
      {
        type: "p",
        text: "The most common side effects are gastrointestinal — **nausea, diarrhea, constipation, vomiting and indigestion** — a direct result of the drug slowing stomach emptying. They're usually worst in the first days after a dose increase, then settle, and for most people they're mild to moderate and improve as the body adjusts. A minority find them bad enough to stop, but the large majority tolerate the drug with sensible management.",
      },
      {
        type: "ul",
        items: [
          "**Go slow on dose increases** — most side effects track with titration; a slower climb is the biggest lever on tolerability.",
          "**Eat smaller, slower meals** — large or rich meals trigger nausea when your stomach empties slowly.",
          "**Go easy on fatty, greasy and very sugary foods**, which worsen nausea.",
          "**Stay hydrated**, especially with any vomiting or diarrhea — dehydration can affect your kidneys.",
          "**Talk to your clinician** about persistent or severe symptoms rather than pushing through.",
        ],
      },
      {
        type: "p",
        text: "Less commonly, semaglutide is associated with more serious issues: pancreatitis, gallbladder problems, kidney issues (often from dehydration) and allergic reactions. It also carries a **boxed warning** because related drugs caused thyroid C-cell tumors in rodents — whether this applies to humans isn't established, but it's why anyone with a personal or family history of medullary thyroid cancer or MEN 2 shouldn't take it. Serious events are uncommon, but know the warning signs (such as severe, persistent abdominal pain) and seek care if they occur. Our guide to [side effects and how to manage them](/guides/glp1-side-effects-and-how-to-manage-them) goes deeper, and because rapid loss can take muscle, see [GLP-1 and muscle loss](/glp1-muscle-loss).",
      },
    ],
  },

  {
    id: "dosing",
    heading: "Dosing and how titration works",
    summary:
      "The Wegovy injection starts low and steps up slowly — typically 0.25 mg weekly, increasing about every four weeks through 0.5, 1.0, 1.7 and up to the 2.4 mg maintenance dose. The low start isn't the treatment dose; it lets your body adjust and minimizes side effects. The oral pill titrates similarly up to 25 mg. Your clinician sets and adjusts the schedule.",
    blocks: [
      {
        type: "p",
        text: "Semaglutide dosing follows a deliberate, gradual schedule — and understanding it prevents a common mistake: expecting big results from the starting dose, which isn't designed to deliver them.",
      },
      {
        type: "p",
        text: "The Wegovy **injection** is taken **once a week**, starting at **0.25 mg** (an introductory dose to let your body adjust, not a treatment dose), then stepping up roughly every four weeks — commonly 0.5 mg, 1.0 mg, 1.7 mg — to the **2.4 mg** maintenance dose. The idea is to reach an effective dose while keeping side effects manageable, which is why the climb is slow. The **oral** pill follows its own gradual schedule up to **25 mg** daily.",
      },
      {
        type: "table",
        caption: "Typical Wegovy injection titration",
        headers: ["Phase", "Dose", "Purpose"],
        rows: [
          ["Starting (≈ month 1)", "0.25 mg weekly", "Let the body adjust — not a treatment dose"],
          ["Step up", "0.5 → 1.0 → 1.7 mg", "Increase ~every 4 weeks as tolerated"],
          ["Maintenance", "2.4 mg weekly", "Full weight-management dose"],
        ],
      },
      {
        type: "p",
        text: "Two things to remember: some people do well below the maximum dose, and compounded programs may structure doses differently — but the same slow-titration principle applies. Never adjust your own dose or rush the schedule to speed results; that's the fast track to miserable side effects. Our [dosing schedule guide](/guides/glp1-dosing-schedule-explained) covers this in more detail. Always follow your prescriber's plan.",
      },
    ],
  },

  {
    id: "maintenance",
    heading: "Staying on it, stopping, and keeping the weight off",
    summary:
      "Semaglutide works while you take it; stop and most of the weight returns — the STEP 1 extension showed about two-thirds regained within a year of stopping. The most proven way to hold your loss is to stay on treatment, often at a maintenance dose, with muscle protection and strong habits as support. Plan for the long term from the start.",
    blocks: [
      {
        type: "p",
        text: "This should shape your whole decision: semaglutide is ongoing treatment for a chronic condition, not a course you finish. The evidence on stopping is clear.",
      },
      {
        type: "p",
        text: "In the STEP 1 trial extension, people who stopped semaglutide **regained about two-thirds of their lost weight within a year**, and the cardiometabolic improvements faded with it. The STEP 4 trial showed the flip side: people who kept taking it maintained and extended their loss, while those switched to placebo regained. So whatever result you reach, keeping it is a function of continuing treatment — often at a lower maintenance dose — rather than hitting a number and walking away.",
      },
      {
        type: "p",
        text: "That doesn't mean you can never stop — it means plan for maintenance from day one. Staying on some form of treatment is the most proven defense; protecting muscle with protein and resistance training, keeping the habits that supported your loss, and monitoring your weight all help, but none has matched continued medication in a trial. We cover exactly how in our guide to [what happens when you stop a GLP-1](/stopping-glp1).",
      },
      {
        type: "callout",
        title: "Choose a program you can stay with",
        text: "Because maintenance is the real game, start with a provider and a price you could realistically sustain long-term — not the flashiest first-month deal. A sustainable monthly cost beats a cheap start you can't keep up, because stopping is what undoes the results.",
      },
    ],
  },

  {
    id: "top-providers",
    heading: "The best providers for semaglutide",
    summary:
      "Because most people access semaglutide through telehealth, who you choose matters — on price, transparency, pharmacy credentials and support. Our top picks are scored by an independent methodology across cost, clinical quality, medications and transparency. Below are the two we rate highest; compare the full field on our best-providers page.",
    blocks: [
      {
        type: "p",
        text: "Since the telehealth route is how most people get semaglutide, the provider you choose shapes your price, your pharmacy credentials, and the support that keeps you consistent. We score the field independently across cost, clinical quality, medications and transparency; rankings aren't for sale. See [how we review](/how-we-review).",
      },
      {
        type: "p",
        text: "Here are the two programs we rate highest overall — both offer semaglutide. The component below pulls their current details live from our data.",
      },
      {
        type: "p",
        text: "Want the full field or a personalized pick? See the [best GLP-1 providers](/best-glp1-providers) ranking, compare [semaglutide programs](/semaglutide-online), or take the [2-minute match quiz](/find-your-match).",
      },
    ],
  },

  {
    id: "verdict",
    heading: "The bottom line",
    summary:
      "Semaglutide is a highly effective, well-proven weight-loss medication — about 15% average loss, with a real shot at 20%+, plus proven heart benefit and a new pill option. Tirzepatide edges it on raw weight loss, but semaglutide wins on track record, cardiovascular data, and often price and access. It's ongoing treatment, needs a prescription, and costs anywhere from ~$69/month compounded to ~$1,349 at list.",
    blocks: [
      {
        type: "p",
        text: "Pull it together:",
      },
      {
        type: "ul",
        items: [
          "**Highly effective** — ~15% average, with about a third of people losing 20%+, plus a proven ~20% cut in cardiovascular events.",
          "**One molecule, several forms** — Wegovy (injection and new pill), Ozempic (diabetes), and compounded; same drug, different label, form and price.",
          "**Cost ranges enormously** — from ~$69/month compounded to ~$349 self-pay Wegovy injection to ~$1,349 at list. The route is the biggest lever.",
          "**Tirzepatide is stronger on weight; semaglutide wins on CV data, track record, a pill option, and often cost.**",
          "**It's ongoing treatment, not a cure** — plan for maintenance; stop and most of it returns.",
        ],
      },
      {
        type: "p",
        text: "If semaglutide is right for you — a decision for you and a clinician — confirm you're a candidate, pick a legitimate provider at a price you can sustain, and go in with realistic expectations and a maintenance plan. Start with our [top providers above](#top-providers) or the [full ranking](/best-glp1-providers), check the [cheapest routes](/cheapest-glp1), or take the [2-minute match quiz](/find-your-match).",
      },
    ],
    readMore: {
      href: "/glp1-weight-loss-results",
      label: "Next: how much weight you'll actually lose — the full response data",
    },
  },
];

export const SEMA_FAQS: { q: string; a: string }[] = [
  {
    q: "How much weight can you lose on semaglutide?",
    a: "In the STEP 1 trial, semaglutide 2.4 mg produced about 14.9% mean weight loss over 68 weeks — but the average hides a wide range. About 86% of people lose at least 5%, 69% at least 10%, 51% at least 15%, and roughly 32% at least 20%. About 1 in 7 don't reach 5%. Individual results vary, and the weight returns if you stop.",
  },
  {
    q: "What's the difference between Ozempic, Wegovy and compounded semaglutide?",
    a: "They're all the same molecule — semaglutide. Wegovy is FDA-approved for weight loss (as an injection and now a daily pill); Ozempic is approved for type 2 diabetes; compounded semaglutide is pharmacy-prepared and dispensed through telehealth, usually the cheapest route. The drug is identical; what differs is the label, FDA approval, form, price and how you get it.",
  },
  {
    q: "How much does semaglutide cost in 2026?",
    a: "It depends on the route. Compounded semaglutide runs from about $69/month through value-leading telehealth programs. Brand Wegovy self-pay through NovoCare is about $349/month for the injection and $149–$299/month for the oral pill by dose. Retail list is around $1,349/month before insurance. With coverage, your copay may be far lower. Confirm current pricing, as it changes.",
  },
  {
    q: "Is the oral Wegovy pill as good as the injection?",
    a: "Close. The oral Wegovy pill's OASIS 4 trial showed about 16.6% mean weight loss in adherent participants at the top dose, comparable to the injection's ~15%. The real trade-off is routine: the injection is once-weekly, while the pill is once-daily and must be taken on an empty stomach with strict timing to absorb properly. Choose the pill to avoid needles; choose the injection for weekly simplicity.",
  },
  {
    q: "Is semaglutide or tirzepatide better for weight loss?",
    a: "For raw weight loss, tirzepatide — in the head-to-head SURMOUNT-5 trial it produced about 20% versus semaglutide's ~14%. But semaglutide has the longest track record, a proven ~20% cardiovascular risk reduction (SELECT) that tirzepatide hasn't matched, an available oral pill, and is often cheaper or more available. The best choice is individual, made with a clinician.",
  },
  {
    q: "Does semaglutide protect your heart?",
    a: "Yes — it's the first weight-loss drug proven to. In the SELECT trial, semaglutide reduced major cardiovascular events (heart attack, stroke, cardiovascular death) by about 20% in adults with established heart disease and overweight or obesity. It also improves blood sugar, blood pressure and cholesterol. This cardiovascular-outcomes evidence is a genuine advantage over tirzepatide, which hasn't yet proven the same.",
  },
  {
    q: "What are the main side effects of semaglutide?",
    a: "The most common are gastrointestinal — nausea, diarrhea, constipation, vomiting and indigestion — usually worst after a dose increase and often easing with time, especially with slow titration. Rare but serious risks include pancreatitis, gallbladder and kidney problems, plus a boxed warning about thyroid tumors seen in animals. Slow dosing, smaller meals, avoiding greasy food and staying hydrated help most people tolerate it.",
  },
  {
    q: "Do you gain the weight back after stopping semaglutide?",
    a: "Most people do. In the STEP 1 extension, people who stopped regained about two-thirds of their lost weight within a year, and the health improvements faded with it. This is biology, not willpower: the drug suppresses appetite only while you take it. Plan for maintenance — often a lower dose — from the start. See our guide on stopping a GLP-1 for how to manage it.",
  },
  {
    q: "How is semaglutide dosed?",
    a: "The Wegovy injection is once weekly, starting at 0.25 mg (an introductory dose, not a treatment dose), increasing about every four weeks through 0.5, 1.0 and 1.7 mg to the 2.4 mg maintenance dose. The oral pill titrates similarly up to 25 mg daily. Many people do well below the maximum. Your clinician sets and adjusts the schedule — never rush it yourself.",
  },
  {
    q: "Is compounded semaglutide safe and legal?",
    a: "Compounded semaglutide from a legitimate, clinician-backed telehealth pharmacy is a widely used, reasonable route, but it's a different regulatory category from branded Wegovy: compounded medications aren't individually FDA-approved finished drugs, and the rules tightened after the FDA declared the semaglutide shortage resolved. Use a provider that works with licensed pharmacies and is transparent about it — and never buy unregulated 'research' semaglutide, which is a real safety risk.",
  },
];

export const SEMA_HOWTO = {
  name: "How to start semaglutide for weight loss, safely",
  steps: [
    {
      name: "Confirm you're a candidate",
      text: "Check your BMI and the clinical criteria (generally BMI 30+, or 27+ with a weight-related condition) with a tool and then a clinician, who makes the actual decision.",
    },
    {
      name: "Choose a legitimate route and form",
      text: "Pick a reputable telehealth program (usually compounded, lowest cost), your own doctor plus a pharmacy for branded Wegovy/Ozempic, or NovoCare self-pay — and decide injection vs the new oral pill. All require a real prescription. Never use unregulated 'research' sellers.",
    },
    {
      name: "Complete a real medical review",
      text: "Do the intake honestly so a licensed clinician can screen for contraindications and prescribe appropriately.",
    },
    {
      name: "Start low and titrate slowly",
      text: "Begin at the low introductory dose and increase only as your clinician directs — slow titration is the biggest lever on side effects.",
    },
    {
      name: "Support the drug",
      text: "Prioritize protein, add resistance training to protect muscle, eat smaller meals to ease nausea, and stay hydrated. Judge progress over months.",
    },
    {
      name: "Plan maintenance from the start",
      text: "Because stopping leads to regain, choose a provider and price you can sustain, and plan for ongoing (often lower-dose) treatment with your clinician.",
    },
  ],
};

export const SEMA_SOURCE_KEYS = [
  "step-1",
  "step-1-extension",
  "step-4",
  "select",
  "surmount-5",
  "wegovy-oral-approval",
  "wegovy-pricing-2026",
  "semaglutide-realworld-2026",
];
