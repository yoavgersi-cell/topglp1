// ─────────────────────────────────────────────────────────────────────────────
// Reference library.
//
// Every clinical claim on TopGLP1 should trace back to a credible primary
// source: peer-reviewed trials (New England Journal of Medicine) and official
// regulators (FDA). Each source below was verified against the primary record.
// Pages cite sources by key; the <MedicalSources> component renders them.
//
// Keeping citations in one place means a source is described once, consistently,
// and every page that relies on it links to the same authoritative URL.
// ─────────────────────────────────────────────────────────────────────────────

export type SourceType = "Clinical trial" | "Regulatory" | "Peer-reviewed" | "Policy analysis";

export interface Source {
  /** Full citation line. */
  citation: string;
  /** Publisher / journal, e.g. "New England Journal of Medicine". */
  publisher: string;
  /** Canonical, stable URL to the primary record. */
  url: string;
  type: SourceType;
  /** Optional one-line note on what this source supports. */
  note?: string;
}

export const SOURCES: Record<string, Source> = {
  "step-1": {
    citation:
      "Wilding JPH, et al. Once-Weekly Semaglutide in Adults with Overweight or Obesity. N Engl J Med. 2021;384(11):989–1002.",
    publisher: "New England Journal of Medicine",
    url: "https://www.nejm.org/doi/full/10.1056/NEJMoa2032183",
    type: "Clinical trial",
    note: "STEP 1 — the pivotal semaglutide 2.4 mg weight-management trial (~14.9% mean weight loss).",
  },
  "surmount-1": {
    citation:
      "Jastreboff AM, et al. Tirzepatide Once Weekly for the Treatment of Obesity. N Engl J Med. 2022;387(3):205–216.",
    publisher: "New England Journal of Medicine",
    url: "https://www.nejm.org/doi/full/10.1056/NEJMoa2206038",
    type: "Clinical trial",
    note: "SURMOUNT-1 — the pivotal tirzepatide obesity trial (up to ~20.9% mean weight loss).",
  },
  "semaglutide-realworld-2026": {
    citation:
      "Real-world semaglutide in an obesity cohort: effectiveness, safety and persistence across sex, BMI and prior GLP-1RA treatment. 2026.",
    publisher: "Peer-reviewed (PMC)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13457613/",
    type: "Peer-reviewed",
    note: "Real-world outcomes tend to trail trial averages, driven heavily by adherence, titration and how long people persist on treatment.",
  },
  "surmount-5": {
    citation:
      "Aronne LJ, et al. Tirzepatide as Compared with Semaglutide for the Treatment of Obesity. N Engl J Med. 2025.",
    publisher: "New England Journal of Medicine",
    url: "https://www.nejm.org/doi/abs/10.1056/NEJMoa2410819",
    type: "Clinical trial",
    note: "SURMOUNT-5 — head-to-head trial; tirzepatide produced greater weight loss than semaglutide at 72 weeks.",
  },
  "step-1-extension": {
    citation:
      "Wilding JPH, et al. Weight regain and cardiometabolic effects after withdrawal of semaglutide: The STEP 1 trial extension. Diabetes Obes Metab. 2022;24(8):1553–1564.",
    publisher: "Diabetes, Obesity and Metabolism",
    url: "https://dom-pubs.onlinelibrary.wiley.com/doi/10.1111/dom.14725",
    type: "Clinical trial",
    note: "After stopping semaglutide, participants regained about two-thirds of their lost weight within a year.",
  },
  "step-4": {
    citation:
      "Rubino D, et al. Effect of Continued Weekly Subcutaneous Semaglutide vs Placebo on Weight Loss Maintenance: The STEP 4 Randomized Clinical Trial. JAMA. 2021;325(14):1414–1425.",
    publisher: "JAMA",
    url: "https://jamanetwork.com/journals/jama/fullarticle/2777886",
    type: "Clinical trial",
    note: "Continuing semaglutide maintained and extended weight loss; switching to placebo led to regain.",
  },
  "surmount-4": {
    citation:
      "Aronne LJ, et al. Continued Treatment With Tirzepatide for Maintenance of Weight Reduction: The SURMOUNT-4 Randomized Clinical Trial. JAMA. 2024;331(1):38–48.",
    publisher: "JAMA",
    url: "https://jamanetwork.com/journals/jama/fullarticle/2812936",
    type: "Clinical trial",
    note: "Stopping tirzepatide led to substantial weight regain; continuing it maintained the loss.",
  },
  "surmount-4-posthoc": {
    citation:
      "Horn DB, et al. Cardiometabolic Parameter Change by Weight Regain on Tirzepatide Withdrawal: A Post Hoc Analysis of the SURMOUNT-4 Trial. JAMA Intern Med. 2026;186(2):157–167.",
    publisher: "JAMA Internal Medicine",
    url: "https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/2841273",
    type: "Peer-reviewed",
    note: "After tirzepatide withdrawal, 82% of participants regained more than a quarter of their lost weight, and cardiometabolic gains reversed in step with the regain.",
  },
  "gallup-glp1-2026": {
    citation:
      "Gallup. In U.S., GLP-1 Usage Reaches New High. Gallup News, 2026.",
    publisher: "Gallup",
    url: "https://news.gallup.com/poll/712157/glp-usage-reaches-new-high.aspx",
    type: "Policy analysis",
    note: "About 11% of U.S. adults reported currently using a GLP-1 for weight loss in 2026, up from 3% in 2024.",
  },
  "mounjaro-2026": {
    citation:
      "Mounjaro (tirzepatide) FDA approval history and prescribing information; Eli Lilly LillyDirect self-pay pricing. 2026.",
    publisher: "Drugs.com / Eli Lilly (LillyDirect)",
    url: "https://www.drugs.com/history/mounjaro.html",
    type: "Policy analysis",
    note: "Mounjaro (tirzepatide) is FDA-approved for type 2 diabetes (2022); in 2026 its label was expanded to reduce cardiovascular risk in adults with type 2 diabetes (SURPASS-CVOT). Lilly reports Mounjaro self-pay around $499/month; retail list ~$1,000+/month. Confirm current pricing directly.",
  },
  "lilly-direct-pricing": {
    citation:
      "Eli Lilly. LillyDirect self-pay pricing for Zepbound (tirzepatide). Lilly, 2026.",
    publisher: "Eli Lilly (LillyDirect)",
    url: "https://www.lilly.com/lillydirect/zepbound",
    type: "Policy analysis",
    note: "LillyDirect self-pay Zepbound vials ~$299 (2.5 mg) to ~$449/month (7.5–15 mg maintenance) by dose, with on-time 45-day refills required to keep the rate; retail list price ~$1,086/month ($1,086.37 per 28-day fill). Confirm current pricing directly.",
  },
  "hims-novo-2026": {
    citation:
      "Hims & Hers settlement with Novo Nordisk and exit from compounded semaglutide for new patients (reported March 2026).",
    publisher: "Reported in financial/industry press, 2026",
    url: "https://finance.yahoo.com/news/hims-glp-1-weight-loss-015100273.html",
    type: "Policy analysis",
    note: "Hims reportedly settled with Novo Nordisk in March 2026 and moved away from compounded semaglutide for new patients toward branded GLP-1 — an example of the tightening compounding landscape.",
  },
  select: {
    citation:
      "Lincoff AM, et al. Semaglutide and Cardiovascular Outcomes in Obesity without Diabetes. N Engl J Med. 2023;389(24):2221–2232.",
    publisher: "New England Journal of Medicine",
    url: "https://www.nejm.org/doi/full/10.1056/NEJMoa2307563",
    type: "Clinical trial",
    note: "SELECT — 20% reduction in major cardiovascular events in adults with obesity and existing heart disease.",
  },
  flow: {
    citation:
      "Perkovic V, et al. Effects of Semaglutide on Chronic Kidney Disease in Patients with Type 2 Diabetes (FLOW). N Engl J Med. 2024;391(2):109–121.",
    publisher: "New England Journal of Medicine",
    url: "https://www.nejm.org/doi/full/10.1056/NEJMoa2403347",
    type: "Clinical trial",
    note: "FLOW — semaglutide reduced the primary composite kidney outcome (major kidney events and cardiovascular death) by 24% (HR 0.76) in adults with type 2 diabetes and chronic kidney disease; trial stopped early for benefit.",
  },
  "retatrutide-p2": {
    citation:
      "Jastreboff AM, et al. Triple–Hormone-Receptor Agonist Retatrutide for Obesity — A Phase 2 Trial. N Engl J Med. 2023;389(6):514–526.",
    publisher: "New England Journal of Medicine",
    url: "https://www.nejm.org/doi/full/10.1056/NEJMoa2301972",
    type: "Clinical trial",
    note: "Phase 2 retatrutide trial (~24% mean weight loss at 48 weeks at the highest dose).",
  },
  "attain-1": {
    citation:
      "Wharton S, et al. Orforglipron, an Oral Small-Molecule GLP-1 Receptor Agonist, for Obesity Treatment (ATTAIN-1). N Engl J Med. 2025.",
    publisher: "New England Journal of Medicine",
    url: "https://www.nejm.org/doi/10.1056/NEJMoa2511774",
    type: "Clinical trial",
    note: "ATTAIN-1 — pivotal phase 3 trial of oral orforglipron in obesity without diabetes (~11–12% mean weight loss at 72 weeks at the highest dose).",
  },
  "attain-2": {
    citation:
      "Frías JP, et al. Orforglipron, an oral small-molecule GLP-1 receptor agonist, for the treatment of obesity in people with type 2 diabetes (ATTAIN-2): a phase 3, randomised, placebo-controlled trial. Lancet. 2025.",
    publisher: "The Lancet",
    url: "https://www.sciencedirect.com/science/article/abs/pii/S0140673625021658",
    type: "Clinical trial",
    note: "ATTAIN-2 — phase 3 orforglipron trial in obesity plus type 2 diabetes (~10.5% weight loss and ~1.8-point A1C reduction at the top dose).",
  },
  "foundayo-label": {
    citation:
      "U.S. Food & Drug Administration / Eli Lilly. FOUNDAYO (orforglipron) tablets — Prescribing Information. Initial U.S. Approval: 2026.",
    publisher: "U.S. Food & Drug Administration (DailyMed)",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8ac446c5-feba-474f-a103-23facb9b5c62",
    type: "Regulatory",
    note: "Official Foundayo label: approved strengths (0.8–17.2 mg), titration, boxed warning for thyroid C-cell tumors, and contraindications.",
  },
  "foundayo-approval-news": {
    citation:
      "American Journal of Managed Care. FDA Approves Lilly's Oral GLP-1 Orforglipron for Obesity (April 2026).",
    publisher: "The American Journal of Managed Care",
    url: "https://www.ajmc.com/view/fda-approves-lilly-s-oral-glp-1-orforglipron-for-obesity",
    type: "Policy analysis",
    note: "Reporting on the April 2026 FDA approval of orforglipron (Foundayo), the first oral GLP-1 with no food or water restrictions, under the FDA National Priority Voucher program.",
  },
  "foundayo-lilly": {
    citation:
      "Eli Lilly. FDA approves Lilly's Foundayo (orforglipron), the only GLP-1 pill for weight loss with no food or water restrictions (April 1, 2026); LillyDirect self-pay pricing.",
    publisher: "Eli Lilly and Company",
    url: "https://investor.lilly.com/news-releases/news-release-details/fda-approves-lillys-foundayotm-orforglipron-only-glp-1-pill",
    type: "Regulatory",
    note: "Foundayo (orforglipron) was FDA-approved April 1, 2026 for chronic weight management, and later for glycemic control in type 2 diabetes. Sold through LillyDirect at about $149/month self-pay, or roughly $25/month with eligible commercial coverage. First oral small-molecule (non-peptide) GLP-1.",
  },
  "wegovy-oral-approval": {
    citation:
      "Novo Nordisk. FDA approves once-daily oral Wegovy (semaglutide 25 mg) for chronic weight management (December 2025); pivotal OASIS 4 trial.",
    publisher: "Novo Nordisk",
    url: "https://www.novonordisk.com/content/nncorp/global/en/news-and-media/news-and-ir-materials/news-details.html?id=916472",
    type: "Regulatory",
    note: "Approval of the first oral GLP-1 for weight management; OASIS 4 showed 16.6% mean weight loss in adherent participants vs 2.7% on placebo over 64 weeks.",
  },
  "wegovy-tablet-label": {
    citation:
      "WEGOVY (semaglutide) tablets, for oral use — Highlights of Prescribing Information. U.S. Food and Drug Administration, 2026.",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215256s033lbl.pdf",
    type: "Regulatory",
    note: "FDA label: Wegovy tablet strengths are 1.5, 4, 9 and 25 mg; start 1.5 mg once daily for 30 days, then escalate every 30 days (4 mg, 9 mg) to the 25 mg maintenance dose from day 91. Take on an empty stomach with ≤4 oz water, then wait 30 minutes.",
  },
  "wegovy-pricing-2026": {
    citation:
      "Novo Nordisk. NovoCare Pharmacy self-pay pricing for Wegovy (injection and oral), 2026.",
    publisher: "Novo Nordisk (NovoCare)",
    url: "https://www.novocare.com/semaglutide/wegovy.html",
    type: "Policy analysis",
    note: "NovoCare self-pay (late 2026): Wegovy injection ~$349/month all doses (intro ~$199 for first fills); oral Wegovy ~$149–$299/month by dose. Retail list ~$1,349/month. Confirm current pricing directly.",
  },
  "triumph-phase3": {
    citation:
      "Eli Lilly. Retatrutide (triple hormone-receptor agonist) phase 3 TRIUMPH program topline results (2025–2026).",
    publisher: "Eli Lilly and Company (investor release)",
    url: "https://investor.lilly.com/news-releases/news-release-details/lillys-triple-agonist-retatrutide-successful-two-additional",
    type: "Clinical trial",
    note: "Phase 3 TRIUMPH topline: retatrutide produced roughly 25% (intention-to-treat) to ~28% (on-treatment) weight loss at the highest dose; FDA submission planned.",
  },
  "step1-bodycomp": {
    citation:
      "Wilding JPH, et al. Impact of semaglutide on body composition in adults with overweight or obesity: exploratory analysis of the STEP 1 study (reported in the STEP-program review, Postgrad Med 2022).",
    publisher: "Postgraduate Medicine (Taylor & Francis)",
    url: "https://www.tandfonline.com/doi/full/10.1080/00325481.2022.2150006",
    type: "Peer-reviewed",
    note: "STEP 1 DXA substudy: semaglutide cut total fat mass ~19.3% and lean body mass ~9.7% over 68 weeks — so lean mass as a share of body weight actually rose.",
  },
  "semalean": {
    citation:
      "SEMALEAN study. Impact of semaglutide on fat mass, lean mass and muscle function in patients with obesity. (2025).",
    publisher: "PubMed Central (NIH)",
    url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12673431/",
    type: "Clinical trial",
    note: "Real-world DXA + handgrip study of semaglutide, tracking fat vs lean mass and measured muscle function over 12 months.",
  },
  "muscle-preservation-review-2026": {
    citation:
      "Aimelet, et al. Pharmacological intervention: challenges and promising outcomes for fat loss and preservation of lean body mass in overweight and type 2 diabetes. Diabetes Obes Metab. 2026.",
    publisher: "Diabetes, Obesity and Metabolism (Wiley)",
    url: "https://dom-pubs.onlinelibrary.wiley.com/doi/full/10.1111/dom.70229",
    type: "Peer-reviewed",
    note: "2026 review of lean-mass loss on GLP-1 therapy (~a quarter to a third of weight lost, broadly comparable to diet) and the investigational muscle-preservation drug pipeline; none approved for this use.",
  },
  "believe-bimagrumab": {
    citation:
      "Heymsfield SB, et al. Bimagrumab plus semaglutide in obesity (BELIEVE): a phase 2 randomized trial. Nat Med. 2026;32:869–882.",
    publisher: "Nature Medicine",
    url: "https://www.nature.com/articles/s41591-026-04204-0",
    type: "Clinical trial",
    note: "Phase 2: bimagrumab + semaglutide reached ~22.1% weight loss with ~92% of it from fat and lean-mass loss limited to ~2.9% (vs ~7.4% on semaglutide alone). Investigational.",
  },
  "courage-trevogrumab": {
    citation:
      "Regeneron. Phase 2 COURAGE trial: trevogrumab prevents lean mass and muscle loss during GLP-1-induced weight loss (presented EASD, October 2026).",
    publisher: "Regeneron (investor release)",
    url: "https://investor.regeneron.com/news-releases/news-release-details/phase-2-courage-trial-confirms-trevogrumab-prevents-lean-mass",
    type: "Clinical trial",
    note: "Phase 2: adding the anti-myostatin antibody trevogrumab to semaglutide preserved lean mass and reduced thigh-muscle loss on MRI. Investigational — not approved.",
  },
  "sarcopenia-glp1-review": {
    citation:
      "GLP-1 Receptor Agonists for Obesity Management in Older Adults: A Scoping Review on the Risk of Sarcopenia and Sarcopenic Obesity. Curr Nutr Rep. 2026.",
    publisher: "Current Nutrition Reports (Springer)",
    url: "https://link.springer.com/article/10.1007/s13668-026-00777-x",
    type: "Peer-reviewed",
    note: "Review supporting resistance exercise plus adequate protein (about 1.2–1.6 g/kg/day) to help preserve muscle during GLP-1 therapy, especially in older adults.",
  },
  "surmount-osa": {
    citation:
      "Malhotra A, et al. Tirzepatide for the Treatment of Obstructive Sleep Apnea (SURMOUNT-OSA). N Engl J Med. 2024; secondary outcomes, Nat Med. 2025.",
    publisher: "Nature Medicine / New England Journal of Medicine",
    url: "https://www.nature.com/articles/s41591-025-04071-1",
    type: "Clinical trial",
    note: "Tirzepatide cut obstructive sleep apnea severity (AHI) by about 20–24 more events/hour than placebo over 52 weeks — the basis for Zepbound's December 2024 FDA approval for OSA with obesity.",
  },
  "wegovy-mash": {
    citation:
      "U.S. Food & Drug Administration / Novo Nordisk. FDA approves Wegovy (semaglutide 2.4 mg) for noncirrhotic MASH with moderate-to-advanced fibrosis (accelerated approval, August 15, 2025); ESSENCE trial.",
    publisher: "U.S. Food & Drug Administration (reported by Healio)",
    url: "https://www.healio.com/news/gastroenterology/20250818/fda-approves-wegovy-for-certain-adults-with-noncirrhotic-mash",
    type: "Regulatory",
    note: "First GLP-1 approved for metabolic dysfunction-associated steatohepatitis (MASH), based on the ESSENCE trial. Accelerated approval; full approval pending confirmatory data.",
  },
  "evoke-alzheimers": {
    citation:
      "Oral semaglutide in early-stage symptomatic Alzheimer's disease (EVOKE and EVOKE+): two phase 3, randomised, placebo-controlled trials. Lancet. 2026.",
    publisher: "The Lancet",
    url: "https://www.thelancet.com/journals/lancet/article/PIIS0140-6736(26)00459-9/fulltext",
    type: "Clinical trial",
    note: "Both phase 3 trials were NEGATIVE — oral semaglutide did not slow early Alzheimer's progression, though some biomarkers improved. A key 2026 correction to earlier dementia hype.",
  },
  "berberine-meta-2026": {
    citation:
      "The effect of berberine on obesity indices: a systematic review and meta-analysis of 23 randomized trials. Int J Obes. 2026.",
    publisher: "International Journal of Obesity (Nature)",
    url: "https://www.nature.com/articles/s41366-025-01943-x",
    type: "Peer-reviewed",
    note: "Berberine produced only about 0.9 kg (−0.88 kg) average weight loss, a BMI drop of ~0.48 and a waist reduction of ~1.3 cm — modest, mixed and from low-quality trials. Far smaller than GLP-1 drugs, and via a different mechanism (AMPK, not GLP-1).",
  },
  "foods-glp1-nutrients": {
    citation:
      "Foods as Modulators of GLP-1 Secretion. Nutrients. 2026;18(18):2995.",
    publisher: "Nutrients (MDPI)",
    url: "https://www.mdpi.com/2072-6643/18/18/2995",
    type: "Peer-reviewed",
    note: "Review of how dietary protein, fiber and polyphenols stimulate the body's own GLP-1 — real but far smaller in magnitude than what medications achieve.",
  },
  "fiber-glp1-review": {
    citation:
      "Dietary fibers to boost endogenous GLP-1 secretion and satiety: a scoping review. 2025.",
    publisher: "PubMed Central (NIH)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13414124/",
    type: "Peer-reviewed",
    note: "Fermentable and viscous fibers (e.g. glucomannan, guar gum, resistant starch) can raise circulating GLP-1 and satiety, though effects vary by fiber type and trials are small and short.",
  },
  "scale-obesity": {
    citation:
      "Pi-Sunyer X, et al. A Randomized, Controlled Trial of 3.0 mg of Liraglutide in Weight Management. N Engl J Med. 2015;373(1):11–22.",
    publisher: "New England Journal of Medicine",
    url: "https://www.nejm.org/doi/full/10.1056/NEJMoa1411892",
    type: "Clinical trial",
    note: "SCALE Obesity and Prediabetes — liraglutide 3.0 mg (~8% mean weight loss).",
  },
  "fda-unapproved-glp1": {
    citation: "U.S. Food & Drug Administration. FDA's Concerns with Unapproved GLP-1 Drugs Used for Weight Loss.",
    publisher: "U.S. Food & Drug Administration",
    url: "https://www.fda.gov/drugs/drug-alerts-and-statements/fdas-concerns-unapproved-glp-1-drugs-used-weight-loss",
    type: "Regulatory",
    note: "FDA guidance on the risks of unapproved and compounded GLP-1 products.",
  },
  "fda-compounding-dosing": {
    citation:
      "U.S. Food & Drug Administration. FDA Alerts Health Care Providers, Compounders and Patients of Dosing Errors Associated with Compounded Injectable Semaglutide Products.",
    publisher: "U.S. Food & Drug Administration",
    url: "https://www.fda.gov/drugs/human-drug-compounding/fda-alerts-health-care-providers-compounders-and-patients-dosing-errors-associated-compounded",
    type: "Regulatory",
    note: "FDA alert on dosing errors with compounded semaglutide.",
  },
  "fda-compounding-policy": {
    citation:
      "U.S. Food & Drug Administration. FDA Clarifies Policies for Compounders as National GLP-1 Supply Begins to Stabilize.",
    publisher: "U.S. Food & Drug Administration",
    url: "https://www.fda.gov/drugs/drug-alerts-and-statements/fda-clarifies-policies-compounders-national-glp-1-supply-begins-stabilize",
    type: "Regulatory",
    note: "How compounding legality changes as drugs leave the FDA shortage list.",
  },
  "fda-drug-shortages": {
    citation: "U.S. Food & Drug Administration. FDA Drug Shortages database.",
    publisher: "U.S. Food & Drug Administration",
    url: "https://www.fda.gov/drugs/drug-shortages",
    type: "Regulatory",
    note: "Official record of current drug shortage status.",
  },
  "kff-medicaid-glp1": {
    citation: "KFF. Medicaid Coverage of and Spending on GLP-1s.",
    publisher: "KFF (Kaiser Family Foundation)",
    url: "https://www.kff.org/medicaid/medicaid-coverage-of-and-spending-on-glp-1s/",
    type: "Policy analysis",
    note: "Tracks which state Medicaid programs cover GLP-1s for obesity.",
  },
  "stateline-glp1-medicaid": {
    citation: "Stateline. States retreat from covering drugs for weight loss (2025).",
    publisher: "Stateline",
    url: "https://stateline.org/2025/11/28/states-retreat-from-covering-drugs-for-weight-loss/",
    type: "Policy analysis",
    note: "Reporting on states adding and dropping Medicaid GLP-1 obesity coverage.",
  },
  "medicare-glp1-bridge": {
    citation: "Medicare Rights Center. GLP-1 Weight-Loss Drug Demonstration Begins July 2026.",
    publisher: "Medicare Rights Center",
    url: "https://www.medicarerights.org/medicare-watch/2026/06/04/glp-1-weight-loss-drug-demonstration-begins-july-2026",
    type: "Policy analysis",
    note: "Details the Medicare GLP-1 Bridge demonstration ($50 copay, July 2026–Dec 2027).",
  },
  "cdc-obesity": {
    citation: "Centers for Disease Control and Prevention. Adult Obesity Facts.",
    publisher: "U.S. Centers for Disease Control and Prevention",
    url: "https://www.cdc.gov/obesity/php/data-research/adult-obesity-facts.html",
    type: "Regulatory",
    note: "US adult obesity prevalence data (roughly 40% of adults).",
  },
  "kff-medicaid-expansion": {
    citation: "KFF. Status of State Medicaid Expansion Decisions.",
    publisher: "KFF (Kaiser Family Foundation)",
    url: "https://www.kff.org/status-of-state-medicaid-expansion-decisions/",
    type: "Policy analysis",
    note: "Tracks which states have adopted the ACA Medicaid expansion; Alabama has not.",
  },
  "cdc-obesity-maps": {
    citation: "CDC. Adult Obesity Prevalence Maps (2023, BRFSS self-reported).",
    publisher: "U.S. Centers for Disease Control and Prevention",
    url: "https://www.cdc.gov/obesity/data-and-statistics/adult-obesity-prevalence-maps.html",
    type: "Regulatory",
    note: "Regional adult obesity prevalence (Midwest 36.0%, South 34.7%, West 29.1%, Northeast 28.6%) and the states where more than 1 in 3 adults have obesity.",
  },
  "kff-medicare-balance": {
    citation: "KFF. What to Know About the BALANCE Model for GLP-1s in Medicare and Medicaid and the Medicare GLP-1 Bridge.",
    publisher: "KFF (Kaiser Family Foundation)",
    url: "https://www.kff.org/medicare/what-to-know-about-the-balance-model-for-glp-1s-in-medicare-and-medicaid/",
    type: "Policy analysis",
    note: "Explains the Medicare GLP-1 Bridge and the follow-on BALANCE Model.",
  },

  "who-obesity": {
    citation: "World Health Organization. Obesity and overweight (fact sheet).",
    publisher: "World Health Organization",
    url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight",
    type: "Regulatory",
    note: "WHO's global definition of overweight/obesity by BMI and worldwide prevalence data.",
  },
  "niddk-obesity-meds": {
    citation:
      "National Institute of Diabetes and Digestive and Kidney Diseases (NIH). Prescription Medications to Treat Overweight & Obesity.",
    publisher: "NIH — NIDDK",
    url: "https://www.niddk.nih.gov/health-information/weight-management/prescription-medications-treat-overweight-obesity",
    type: "Regulatory",
    note: "NIH guidance on FDA-approved anti-obesity medications (including GLP-1s): how they work and who qualifies (BMI ≥30, or ≥27 with a weight-related condition).",
  },

  // ── UK sources (NHS / NICE / MHRA) ──────────────────────────────────────────
  "nice-ta875": {
    citation: "National Institute for Health and Care Excellence. Semaglutide for managing overweight and obesity (TA875).",
    publisher: "NICE",
    url: "https://www.nice.org.uk/guidance/ta875/chapter/1-Recommendations",
    type: "Regulatory",
    note: "NICE recommendation for Wegovy (semaglutide) on the NHS — specialist weight-management service, max 2 years, BMI thresholds.",
  },
  "nhs-tirzepatide-ta1026": {
    citation: "NHS England. Interim commissioning guidance: NICE TA1026 tirzepatide for managing overweight and obesity.",
    publisher: "NHS England",
    url: "https://www.england.nhs.uk/long-read/interim-commissioning-guidance-nice-ta1026-tirzepatide/",
    type: "Regulatory",
    note: "The phased NHS rollout of Mounjaro (tirzepatide) from 23 June 2025 and the eligibility cohorts.",
  },
  "mhra-illegal-weightloss": {
    citation: "Medicines and Healthcare products Regulatory Agency. UK medicines regulator warns against buying weight-loss medicines without a prescription.",
    publisher: "MHRA (GOV.UK)",
    url: "https://www.gov.uk/government/news/uk-medicines-regulator-warns-against-buying-weight-loss-medicines-without-a-prescription-this-new-year",
    type: "Regulatory",
    note: "MHRA warning that it is illegal to sell GLP-1 medicines without a prescription in the UK.",
  },
  "mhra-record-seizure": {
    citation: "Medicines and Healthcare products Regulatory Agency. MHRA smashes major illicit weight-loss medicine production facility in record seizure.",
    publisher: "MHRA (GOV.UK)",
    url: "https://www.gov.uk/government/news/mhra-smashes-majorillicitweight-loss-medicine-production-facility-in-record-seizure",
    type: "Regulatory",
    note: "Enforcement against unlicensed/compounded weight-loss medicines in the UK.",
  },
  "nhs-obesity": {
    citation: "NHS. Obesity — overview and treatment.",
    publisher: "NHS",
    url: "https://www.nhs.uk/conditions/obesity/",
    type: "Regulatory",
    note: "NHS guidance on obesity and weight-management options, including specialist services.",
  },
  "which-glp1-uk-costs": {
    citation: "Which?. Weight-loss injections: Wegovy vs Mounjaro, private costs and NHS options explained.",
    publisher: "Which?",
    url: "https://www.which.co.uk/reviews/nutrition-and-supplements/article/weight-loss-injections-wegovy-vs-mounjaro-private-costs-and-nhs-options-explained-aCic43r0uxdE",
    type: "Policy analysis",
    note: "Independent consumer comparison of UK private GLP-1 pricing and NHS access.",
  },
};

export function getSources(keys: string[]): (Source & { key: string })[] {
  return keys
    .map((key) => (SOURCES[key] ? { key, ...SOURCES[key] } : null))
    .filter((s): s is Source & { key: string } => Boolean(s));
}
