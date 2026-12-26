// guides.js — VA rating calculator, condition, PACT Act, DBQ and TDIU pages.
// One content model renders both the HTML page (renderGuideHtml) and the
// markdown copy (ai-readable.js renderPage), so the two cannot drift.
// Every rate and criterion comes from va-data.js, which is generated from
// va.gov and eCFR; every section that states a rule links its source.
// Educational content only: no outcome promises, no medical or legal advice.
import { VA_DATA } from "./va-data.js";

const SITE_URL = "https://esbeincorporated.org";
const UPDATED = "2026-12-26";
const READ = "December 26, 2026";
const EFFECTIVE = "December 1, 2026";
const CFR_DATE = "December 22, 2026";
const DETERMINATION =
  "https://apps.irs.gov/pub/epostcard/dl/FinalLetter_87-1218291_ESBEINCORPORATED_05012026_v1.0.pdf";
const DISCLOSURE =
  "ESBE Incorporated is a 501(c)(3) nonprofit organization, EIN 87-1218291. AIVA Claims is a charitable program of ESBE Incorporated. ESBE Tech is a separate for-profit technology company. ESBE Incorporated is not affiliated with or endorsed by the U.S. Department of Veterans Affairs.";

const L = (text, url) => ({ text, url });
const va = (path) => `https://www.va.gov/${path}`;
const cfr = (section) => `https://www.ecfr.gov/current/title-38/section-${section}`;
const CFR = (section, about) => L(`38 CFR ${section} — ${about} (eCFR)`, cfr(section));
const RATES_URL = va("disability/compensation-rates/veteran-rates/");
const DBQ_URL = "https://www.benefits.va.gov/compensation/dbq_publicdbqs.asp";
const EVIDENCE_URL = va("disability/how-to-file-claim/evidence-needed/");
const HAZARDS_URL = va("disability/eligibility/hazardous-materials-exposure/specific-environmental-hazards/");

const usd = (n) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const { rates, criteria, notes } = VA_DATA;
const alone = (level) =>
  level === "0" ? "$0.00" : usd(level === "10" || level === "20" ? rates.low[level] : rates.noChild.alone[level]);

const criteriaTable = (caption, rows) => ({
  caption,
  head: ["Rating", "Criteria, quoted from the rating schedule", `Monthly, veteran alone (from ${EFFECTIVE})`],
  rows: rows.map(([text, level]) => [`${level}%`, text, alone(level)]),
});

const payNote = {
  paragraphs: [
    "The dollar column is the published rate if that rating were your only one and you had no dependents. Several ratings are combined, not added, so one condition rarely adds its full table amount on top of another.",
  ],
  links: [
    L("Combine your ratings with the calculator", `${SITE_URL}/va-disability-calculator`),
    L("VA.gov: current compensation rates", RATES_URL),
  ],
};

// Sections every condition page shares.
const connection = (extra = []) => ({
  id: "service-connection",
  eyebrow: "SERVICE CONNECTION",
  heading: "A rating comes after service connection.",
  paragraphs: [
    "VA rates a condition only once it is service connected. For a direct claim VA generally looks for a current condition, an event, injury or illness during service, and a link between the two. A condition can also be service connected as secondary: caused by, or made worse beyond its natural progress by, a condition that is already service connected. For aggravation, VA needs medical evidence of the baseline severity.",
    ...extra,
  ],
  links: [
    CFR("3.303", "principles of service connection"),
    CFR("3.310", "secondary service connection"),
    L("VA.gov: evidence needed for your claim", EVIDENCE_URL),
    L("When a claim needs a nexus letter", `${SITE_URL}/nexus-letter`),
  ],
});

const evidence = (bullets, dbqLine) => ({
  id: "evidence",
  eyebrow: "EVIDENCE",
  heading: "Records that speak to the criteria.",
  paragraphs: ["VA decides on the evidence in your file. Useful records usually include:"],
  bullets: [
    "A current diagnosis and your treatment records",
    "Service treatment records and your DD214 or other separation documents",
    ...bullets,
    "Lay statements from you or people who know the condition (VA Form 21-10210)",
  ],
  links: [L("VA.gov: evidence needed", EVIDENCE_URL), L(dbqLine, `${SITE_URL}/dbq-guide`)],
});

const source = (section, about) => ({ links: [CFR(section, about)] });

function condition({ slug, name, title, h1, description, ratingHeading, intro, table, noteKeys, ratingText = [], section, about, serviceExtra, evidenceBullets, dbq, extra = [] }) {
  return {
    path: `/conditions/${slug}`,
    title,
    h1,
    description,
    crumb: name,
    eyebrow: "CONDITION GUIDE",
    sections: [
      {
        id: "rating-criteria",
        eyebrow: "RATING CRITERIA",
        heading: ratingHeading,
        paragraphs: intro,
        table,
        ...source(section, about),
        after: [
          ...(noteKeys ? notes[noteKeys] : []),
          ...ratingText,
          `Source text as shown by eCFR on ${CFR_DATE}. Rules change; check the linked section for the current wording. VA assigns the rating, and no page can tell you what yours will be.`,
        ],
      },
      { id: "payment", eyebrow: "PAYMENT", heading: "What the percentages pay.", ...payNote },
      ...extra,
      connection(serviceExtra),
      evidence(evidenceBullets, `Which DBQ applies: ${dbq}`),
    ],
  };
}

const CONDITIONS = [
  condition({
    slug: "sleep-apnea",
    name: "Sleep apnea",
    title: "Sleep Apnea VA Rating (0, 30, 50, 100%) and CPAP | ESBE",
    h1: "Sleep apnea VA rating, including CPAP",
    description:
      "The VA rating criteria for sleep apnea (diagnostic code 6847): 0, 30, 50 and 100 percent, where CPAP fits, the 2027 monthly rates, and the records that speak to each level.",
    ratingHeading: "Diagnostic code 6847.",
    intro: [
      "VA rates obstructive, central and mixed sleep apnea under one diagnostic code. The 50 percent level is the one written around a breathing assistance device such as a CPAP machine: the wording is that the condition requires its use.",
    ],
    table: criteriaTable("38 CFR 4.97, diagnostic code 6847", criteria.sleepApnea),
    section: "4.97",
    about: "respiratory system ratings",
    serviceExtra: [
      `Sleep apnea is not on VA's published list of burn pit and toxic exposure presumptive conditions (read ${READ}), so a claim generally needs direct or secondary service connection.`,
    ],
    evidenceBullets: [
      "A sleep study report documenting the sleep disorder breathing",
      "The prescription or order for CPAP or another device, and why it was needed",
      "Notes about daytime sleepiness and how it affects work and driving",
    ],
    dbq: "Sleep Apnea",
  }),
  condition({
    slug: "tinnitus",
    name: "Tinnitus and hearing loss",
    title: "Tinnitus and Hearing Loss VA Rating | ESBE",
    h1: "Tinnitus and hearing loss VA ratings",
    description:
      "How VA rates recurrent tinnitus (10 percent, diagnostic code 6260) and hearing loss (audiology tables in 38 CFR 4.85), with 2027 monthly rates and exam rules.",
    ratingHeading: "Tinnitus: diagnostic code 6260.",
    intro: ["Recurrent tinnitus has a single schedular level."],
    table: criteriaTable("38 CFR 4.87, diagnostic code 6260", criteria.tinnitus),
    noteKeys: "tinnitus",
    section: "4.87",
    about: "ear ratings",
    extra: [
      {
        id: "hearing-loss",
        eyebrow: "HEARING LOSS",
        heading: "Hearing loss is measured, then looked up.",
        paragraphs: [
          "For VA purposes a hearing exam is done by a state-licensed audiologist, without hearing aids, and includes a puretone test and the Maryland CNC speech discrimination test.",
          "The puretone threshold average is the thresholds at 1000, 2000, 3000 and 4000 Hertz added together and divided by four. That average and the speech score give each ear a Roman numeral from I to XI (Table VI, or Table VIa when the speech test is not appropriate), and Table VII turns the two numerals into a percentage. Exceptional patterns have their own rule.",
          "Separately, impaired hearing counts as a disability for VA only when at least one of these is true: a threshold at 500, 1000, 2000, 3000 or 4000 Hertz is 40 decibels or greater; thresholds for at least three of those frequencies are 26 decibels or greater; or the Maryland CNC score is below 94 percent. A service-connected hearing loss can still be rated 0 percent.",
        ],
        links: [
          CFR("4.85", "evaluation of hearing impairment, with Tables VI and VII"),
          CFR("4.86", "exceptional patterns"),
          CFR("3.385", "when impaired hearing is a disability"),
        ],
      },
    ],
    evidenceBullets: [
      "Audiology results, including any from entry to and exit from service",
      "Your military duties and noise exposure",
      "When the ringing or hearing difficulty started and how often it happens",
    ],
    dbq: "Hearing Loss and Tinnitus is not a public-use DBQ",
  }),
  condition({
    slug: "migraines",
    name: "Migraine",
    title: "Migraine VA Rating (0, 10, 30, 50%) | ESBE",
    h1: "Migraine VA rating",
    description:
      "The VA rating criteria for migraine (diagnostic code 8100): 0, 10, 30 and 50 percent, what frequency has to do with it, 2027 monthly rates and useful records.",
    ratingHeading: "Diagnostic code 8100.",
    intro: [
      "The migraine criteria turn on how often prostrating attacks happen and, at 50 percent, on their economic effect. The diagnostic code does not itself define the word prostrating.",
    ],
    table: criteriaTable("38 CFR 4.124a, diagnostic code 8100", criteria.migraine),
    section: "4.124a",
    about: "neurological ratings",
    evidenceBullets: [
      "A headache log: date, how long it lasted, and what you had to stop doing",
      "Medication and urgent care records tied to attacks",
      "Work records or statements showing missed or interrupted work",
    ],
    dbq: "Headaches (including Migraines)",
  }),
  condition({
    slug: "ptsd",
    name: "PTSD",
    title: "PTSD VA Rating Criteria (0 to 100%) | ESBE",
    h1: "PTSD VA rating criteria",
    description:
      "How VA rates PTSD under the General Rating Formula for Mental Disorders: 0, 10, 30, 50, 70 and 100 percent, the stressor rules in 38 CFR 3.304(f), and 2027 monthly rates.",
    ratingHeading: "One formula for mental disorders.",
    intro: [
      "PTSD (diagnostic code 9411) is rated under the General Rating Formula for Mental Disorders. Each level describes occupational and social impairment. The listed symptoms are examples of that level, introduced by the words such symptoms as.",
      "If you are in crisis now, the Veterans Crisis Line is free and confidential: call 988 and press 1, or text 838255.",
    ],
    table: criteriaTable("38 CFR 4.130, General Rating Formula for Mental Disorders", criteria.mental),
    ratingText: [
      "When a mental disorder that develops in service from a highly stressful event is severe enough to bring about release from active service, VA assigns at least 50 percent and schedules an examination within six months of discharge (38 CFR 4.129).",
    ],
    section: "4.130",
    about: "mental disorder ratings",
    extra: [
      {
        id: "stressor",
        eyebrow: "THE STRESSOR",
        heading: "PTSD has its own service-connection rule.",
        paragraphs: [
          "Service connection for PTSD requires medical evidence diagnosing it, a medical link between current symptoms and an in-service stressor, and credible supporting evidence that the stressor happened.",
          "In some situations your own testimony may be enough to establish the stressor when it fits the circumstances of your service and nothing clearly shows otherwise: combat, prisoner-of-war experience, PTSD diagnosed during service, or fear of hostile military or terrorist activity confirmed by a VA or VA-contracted psychiatrist or psychologist. For claims based on in-service personal assault, evidence from outside service records can corroborate the account.",
        ],
        links: [CFR("3.304", "direct service connection, paragraph (f) for PTSD"), L("VA.gov: PTSD compensation", va("disability/eligibility/ptsd/"))],
      },
    ],
    evidenceBullets: [
      "Mental health treatment records",
      "A description of the in-service event, with dates and places as well as you know them",
      "Statements about changes in work, sleep and relationships",
    ],
    dbq: "Initial PTSD is not a public-use DBQ; PTSD Review is",
  }),
  condition({
    slug: "gerd",
    name: "GERD",
    title: "GERD VA Rating: Diagnostic Code 7206 | ESBE",
    h1: "GERD VA rating",
    description:
      "The current VA rating criteria for gastroesophageal reflux disease (diagnostic code 7206, added May 19, 2024): 0 to 80 percent, the documentation required, and 2027 monthly rates.",
    ratingHeading: "Diagnostic code 7206.",
    intro: [
      "GERD has had its own diagnostic code since May 19, 2024. Each compensable level below is written in terms of esophageal stricture, so reflux symptoms alone are not what the current wording measures. Older decisions were made under different criteria.",
    ],
    table: criteriaTable("38 CFR 4.114, diagnostic code 7206", criteria.gerd),
    noteKeys: "gerd",
    section: "4.114",
    about: "digestive system ratings",
    evidenceBullets: [
      "Barium swallow, CT or upper endoscopy (EGD) reports",
      "Records of any dilatation or stent procedures, with dates",
      "Current medication list and why each was prescribed",
    ],
    dbq: "Esophageal Disorders",
  }),
  condition({
    slug: "hypertension",
    name: "Hypertension",
    title: "Hypertension (High Blood Pressure) VA Rating | ESBE",
    h1: "Hypertension VA rating",
    description:
      "The VA rating criteria for hypertension (diagnostic code 7101): 10, 20, 40 and 60 percent, the blood pressure reading rule, Agent Orange and one-year presumptions, and 2027 rates.",
    ratingHeading: "Diagnostic code 7101.",
    intro: [
      "Hypertension ratings turn on where your diastolic or systolic readings predominantly fall. Readings that do not reach the 10 percent wording can still be service connected at a noncompensable level.",
    ],
    table: criteriaTable("38 CFR 4.104, diagnostic code 7101", criteria.hypertension),
    noteKeys: "hypertension",
    section: "4.104",
    about: "cardiovascular ratings",
    serviceExtra: [
      "Two presumptions can apply. The PACT Act added high blood pressure to the Agent Orange presumptive conditions. Separately, hypertension that shows up to a compensable degree within one year after separation can be presumed connected for qualifying service, which generally means at least 90 days of active, continuous service.",
    ],
    evidenceBullets: [
      "Blood pressure readings across at least three different days",
      "When blood pressure medication started and the readings before it",
      "Service dates and locations if you are relying on a presumption",
    ],
    dbq: "Hypertension",
  }),
  condition({
    slug: "ibs",
    name: "IBS",
    title: "IBS VA Rating (10, 20, 30%): Code 7319 | ESBE",
    h1: "Irritable bowel syndrome (IBS) VA rating",
    description:
      "The current VA rating criteria for irritable bowel syndrome (diagnostic code 7319): 10, 20 and 30 percent based on how often abdominal pain occurs, plus the Gulf War rule and 2027 rates.",
    ratingHeading: "Diagnostic code 7319.",
    intro: [
      "IBS criteria changed on May 19, 2024. Each level looks at abdominal pain related to defecation over the previous three months, together with at least two other listed features.",
    ],
    table: criteriaTable("38 CFR 4.114, diagnostic code 7319", criteria.ibs),
    noteKeys: "ibs",
    section: "4.114",
    about: "digestive system ratings",
    serviceExtra: [
      "For Persian Gulf War veterans, 38 CFR 3.317 lists functional gastrointestinal disorders, including IBS, among the chronic disabilities it can cover. It requires qualifying service in Southwest Asia and that the condition appear during that service or reach 10 percent by a date set in the rule (December 31, 2026 as shown by eCFR on December 22, 2026). Read the current text before relying on it.",
    ],
    evidenceBullets: [
      "A three-month symptom diary covering pain days and bowel changes",
      "Gastroenterology notes and test results",
      "Service dates and locations if you are relying on the Gulf War rule",
    ],
    dbq: "Intestinal Conditions",
  }),
  condition({
    slug: "sinusitis",
    name: "Sinusitis and rhinitis",
    title: "Sinusitis and Rhinitis VA Rating | ESBE",
    h1: "Sinusitis and rhinitis VA ratings",
    description:
      "VA rating criteria for chronic sinusitis (diagnostic codes 6510 to 6514) and allergic rhinitis (6522), the burn pit and particulate matter presumption, and 2027 monthly rates.",
    ratingHeading: "Chronic sinusitis: codes 6510 to 6514.",
    intro: [
      "Sinusitis ratings count incapacitating and non-incapacitating episodes. An incapacitating episode means one that requires bed rest and treatment by a physician.",
    ],
    table: criteriaTable("38 CFR 4.97, General Rating Formula for Sinusitis", criteria.sinusitis),
    section: "4.97",
    about: "respiratory system ratings",
    extra: [
      {
        id: "rhinitis",
        eyebrow: "RHINITIS",
        heading: "Allergic or vasomotor rhinitis: code 6522.",
        table: criteriaTable("38 CFR 4.97, diagnostic code 6522", criteria.rhinitis),
        links: [CFR("4.97", "respiratory system ratings")],
      },
    ],
    serviceExtra: [
      "Asthma, rhinitis and sinusitis (including rhinosinusitis) are presumed connected to fine particulate matter exposure for qualifying service: the Southwest Asia theater during the Persian Gulf War, or Afghanistan, Syria, Djibouti or Uzbekistan on or after September 19, 2001. The presumption can be rebutted by affirmative evidence.",
    ],
    evidenceBullets: [
      "A dated record of episodes, antibiotic courses and how long each lasted",
      "ENT notes and imaging, including any finding of polyps or nasal obstruction",
      "Deployment locations and dates",
    ],
    dbq: "Sinusitis, Rhinitis and Other Conditions of the Nose, Throat, Larynx and Pharynx",
  }),
];
CONDITIONS.find((p) => p.path === "/conditions/sinusitis").sections
  .find((s) => s.id === "service-connection").links.push(CFR("3.320", "fine particulate matter presumption"));
CONDITIONS.find((p) => p.path === "/conditions/ibs").sections
  .find((s) => s.id === "service-connection").links.push(CFR("3.317", "Persian Gulf veterans"));
CONDITIONS.find((p) => p.path === "/conditions/hypertension").sections
  .find((s) => s.id === "service-connection").links.push(
    L("VA.gov: Agent Orange exposure and compensation", va("disability/eligibility/hazardous-materials-exposure/agent-orange/")),
    CFR("3.309", "diseases with presumptive service connection"),
    CFR("3.307", "time limits for presumptions"),
  );

const STATUS_LABELS = [
  ["alone", "Veteran alone"],
  ["spouse", "With spouse"],
  ["spouse1p", "With spouse and 1 parent"],
  ["spouse2p", "With spouse and 2 parents"],
  ["p1", "With 1 parent"],
  ["p2", "With 2 parents"],
];
const rateTable = (caption, table, levels) => ({
  caption,
  head: ["Dependents", ...levels.map((l) => `${l}%`)],
  rows: STATUS_LABELS.map(([key, label]) => [label, ...levels.map((l) => usd(table[key][l]))]),
});
const addedTable = {
  caption: `Added monthly amounts, from ${EFFECTIVE}`,
  head: ["Added for", ...["30", "40", "50", "60", "70", "80", "90", "100"].map((l) => `${l}%`)],
  rows: [
    ["childUnder18", "Each additional child under 18"],
    ["childSchool", "Each additional child over 18 in a qualifying school program"],
    ["spouseAA", "Spouse receiving Aid and Attendance"],
  ].map(([key, label]) => [label, ...["30", "40", "50", "60", "70", "80", "90", "100"].map((l) => usd(rates.added[key][l]))]),
};

const CALCULATOR = {
  path: "/va-disability-calculator",
  title: "VA Disability Calculator 2027: Combined Rating and Pay | ESBE",
  h1: "VA disability calculator: combined rating and 2027 pay",
  description:
    "Unofficial VA disability calculator. Combine your ratings the way 38 CFR 4.25 and 4.26 do, including the bilateral factor, and see the 2027 monthly rate. Nothing you enter is sent anywhere.",
  crumb: "VA disability calculator",
  eyebrow: `UNOFFICIAL CALCULATOR • RATES EFFECTIVE ${EFFECTIVE.toUpperCase()}`,
  calculator: true,
  sections: [
    {
      id: "calculator",
      eyebrow: "CALCULATOR",
      heading: "Combine your ratings.",
      paragraphs: [
        "Enter each rating separately. If a rating is for an arm or a leg, say which side so the bilateral factor can be applied. The calculation runs in your browser; your entries are not sent to us or stored.",
      ],
      widget: true,
      links: [CFR("4.25", "combined ratings table"), CFR("4.26", "bilateral factor")],
    },
    {
      id: "how-va-math-works",
      eyebrow: "VA MATH",
      heading: "Why 50 and 30 make 70, not 80.",
      paragraphs: [
        "Each rating applies to what is left after the ratings before it. Ratings are ordered from highest to lowest. A 50 percent rating leaves 50 percent; 30 percent of that is 15, so the combined value is 65.",
        "With more ratings, the whole-number combined value is combined with the next rating. Only the final value is rounded to the nearest 10, with fives going up. So 65 becomes 70 percent. If a third rating of 10 percent is added, 65 and 10 give 69, which also rounds to 70.",
        "Bilateral factor: when compensable disabilities affect both arms or both legs (or paired skeletal muscles), those are combined first and 10 percent of that value is added, not combined, before continuing. Two 10 percent knee ratings combine to 19, plus 1.9, which the regulation's own example carries forward as 21. If leaving a limb out of the factor would give a higher result, the rule requires the more favorable calculation.",
        "Limits of this tool: it does not handle paired skeletal muscles that are not entered as arms or legs, special monthly compensation, amputation-rule caps, pyramiding, individual unemployability or temporary ratings.",
      ],
      links: [L("VA.gov: about disability ratings", va("disability/about-disability-ratings/")), CFR("4.25", "combined ratings table"), CFR("4.26", "bilateral factor")],
    },
    {
      id: "rates",
      eyebrow: "2027 RATES",
      heading: "Monthly compensation rates.",
      paragraphs: [
        `Effective ${EFFECTIVE}. 10 percent: ${usd(rates.low["10"])}. 20 percent: ${usd(rates.low["20"])}. Dependents add nothing at those two levels.`,
      ],
      table: rateTable("No children, 30% to 60%", rates.noChild, ["30", "40", "50", "60"]),
      moreTables: [
        rateTable("No children, 70% to 100%", rates.noChild, ["70", "80", "90", "100"]),
        rateTable("With one child, 30% to 60%", rates.withChild, ["30", "40", "50", "60"]),
        rateTable("With one child, 70% to 100%", rates.withChild, ["70", "80", "90", "100"]),
        addedTable,
      ],
      after: [`Figures read from VA.gov on ${READ}. VA.gov is the authority; if it differs from this page, VA.gov is right.`],
      links: [L("VA.gov: current compensation rates", RATES_URL)],
    },
    {
      id: "next",
      eyebrow: "NEXT",
      heading: "If a rating does not match your condition.",
      paragraphs: [
        "Read the criteria for the condition, compare them with your medical records, and decide what to do. You can ask for an increase when a service-connected condition has gotten worse, or use a decision review if you disagree with a decision. Asking for an increase means VA looks at the condition again.",
      ],
      links: [
        L("Condition rating guides", `${SITE_URL}/va-guides`),
        L("VA.gov: decision reviews", va("decision-reviews/")),
        L("TDIU: unemployability", `${SITE_URL}/tdiu`),
      ],
    },
  ],
};

const TDIU = {
  path: "/tdiu",
  title: "TDIU: VA Individual Unemployability Requirements | ESBE",
  h1: "TDIU: VA Individual Unemployability",
  description:
    "TDIU pays at the 100 percent rate when service-connected disabilities keep a veteran from substantially gainful work. The rating thresholds, VA Forms 21-8940 and 21-4192, and evidence.",
  crumb: "TDIU",
  eyebrow: "UNEMPLOYABILITY GUIDE",
  sections: [
    {
      id: "what",
      eyebrow: "THE BASICS",
      heading: "Paid at 100 percent, rating unchanged.",
      paragraphs: [
        `Total disability based on individual unemployability (TDIU) applies when you cannot get or keep substantially gainful employment because of service-connected disabilities. Compensation is paid at the 100 percent rate (${usd(rates.noChild.alone["100"])} a month for a veteran alone, from ${EFFECTIVE}), while your combined rating stays what it was. Odd jobs and other marginal employment do not count as substantially gainful.`,
      ],
      links: [L("VA.gov: Individual Unemployability", va("disability/eligibility/special-claims/unemployability/")), L("VA.gov: current compensation rates", RATES_URL), CFR("4.16", "total ratings based on unemployability")],
    },
    {
      id: "thresholds",
      eyebrow: "THRESHOLDS",
      heading: "The rating requirements.",
      paragraphs: ["The schedular route in 38 CFR 4.16(a) needs one of these:"],
      bullets: [
        "One service-connected disability rated 60 percent or more; or",
        "Two or more, with at least one rated 40 percent or more and a combined rating of 70 percent or more.",
      ],
      after: [
        "For the 60 percent or 40 percent test, some groups count as one disability: disabilities of one or both arms, or of one or both legs, including the bilateral factor, disabilities from a common cause or single accident, disabilities of one body system, multiple injuries incurred in action, and multiple disabilities incurred as a prisoner of war.",
        "Veterans who are unemployable but do not meet these percentages are to be referred for extra-schedular consideration under 38 CFR 4.16(b). Meeting a threshold does not by itself grant TDIU.",
      ],
      links: [CFR("4.16", "total ratings based on unemployability"), L("Check your combined rating", `${SITE_URL}/va-disability-calculator`)],
    },
    {
      id: "forms",
      eyebrow: "FORMS AND EVIDENCE",
      heading: "What VA asks for.",
      bullets: [
        "VA Form 21-8940, your application for increased compensation based on unemployability",
        "VA Form 21-4192, employment information completed by your most recent employer",
        "Medical evidence showing how service-connected disabilities prevent steady work",
        "Your work and education history",
      ],
      links: [L("VA.gov: about VA Form 21-8940", va("forms/21-8940/")), L("VA.gov: evidence needed", EVIDENCE_URL)],
    },
    {
      id: "working",
      eyebrow: "AFTER A GRANT",
      heading: "Work and reductions.",
      paragraphs: [
        "VA may ask you to verify employment status (VA Form 21-4140). Reducing a TDIU-based total rating requires that actual employability be established by clear and convincing evidence. If you start substantially gainful work, the rating may not be reduced solely for that reason unless you keep the occupation for 12 consecutive months.",
        "Marginal employment is generally deemed to exist when earned annual income does not exceed the Census Bureau poverty threshold for one person, and can also be found on the facts above it, such as in a sheltered workshop or family business.",
      ],
      links: [CFR("3.343", "continuance of total ratings"), CFR("4.16", "marginal employment")],
    },
  ],
};

const PACT = {
  path: "/pact-act",
  title: "PACT Act Presumptive Conditions and Locations | ESBE",
  h1: "PACT Act: presumptive conditions and locations",
  description:
    "Which burn pit, toxic exposure and Agent Orange conditions VA presumes are service connected, the qualifying places and dates, and what to file if you were denied before.",
  crumb: "PACT Act",
  eyebrow: "TOXIC EXPOSURE GUIDE",
  sections: [
    {
      id: "presumption",
      eyebrow: "THE BASICS",
      heading: "What presumptive means.",
      paragraphs: [
        "The PACT Act expanded VA health care and benefits for veterans exposed to burn pits, Agent Orange and other toxic substances. For a presumptive condition you do not have to prove that service caused it. You still need the diagnosis and the qualifying service, and VA still decides the rating.",
      ],
      links: [L("VA.gov: the PACT Act and your benefits", va("resources/the-pact-act-and-your-va-benefits/"))],
    },
    {
      id: "conditions",
      eyebrow: "BURN PITS",
      heading: "Burn pit and particulate presumptive conditions.",
      paragraphs: ["Cancers VA lists as presumptive:"],
      bullets: ["Brain cancer", "Gastrointestinal cancer of any type", "Genitourinary cancer", "Glioblastoma", "Head cancer of any type", "Hematologic and lymphatic cancers", "Kidney cancer", "Lymphoma of any type", "Melanoma", "Neck cancer of any type", "Pancreatic cancer", "Reproductive cancer of any type", "Respiratory cancer of any type"],
      after: ["Illnesses VA lists as presumptive: asthma diagnosed after service, chronic bronchitis, chronic obstructive pulmonary disease (COPD), chronic rhinitis, chronic sinusitis, constrictive or obliterative bronchiolitis, emphysema, granulomatous disease, interstitial lung disease, pleuritis, pulmonary fibrosis and sarcoidosis.", `List read from VA.gov on ${READ}. It includes additions VA made in January 2025.`],
      links: [L("VA.gov: burn pits and environmental hazards", HAZARDS_URL), L("VA.gov: the PACT Act and your benefits", va("resources/the-pact-act-and-your-va-benefits/")), L("Sinusitis and rhinitis rating criteria", `${SITE_URL}/conditions/sinusitis`)],
    },
    {
      id: "locations",
      eyebrow: "WHERE AND WHEN",
      heading: "Burn pit exposure locations.",
      table: {
        caption: "Presumption of exposure, including the airspace above each location",
        head: ["Served on or after", "Locations"],
        rows: [
          ["September 11, 2001", "Afghanistan, Djibouti, Egypt, Jordan, Lebanon, Syria, Uzbekistan, Yemen"],
          ["August 2, 1990", "Bahrain, Iraq, Kuwait, Oman, Qatar, Saudi Arabia, Somalia, United Arab Emirates, the Arabian Sea, Gulf of Aden, Gulf of Oman, neutral zone between Iraq and Saudi Arabia, Persian Gulf and Red Sea"],
        ],
      },
      after: ["If your condition or location is not listed you can still file, with evidence connecting the condition to your service."],
      links: [L("VA.gov: burn pits and environmental hazards", HAZARDS_URL)],
    },
    {
      id: "agent-orange",
      eyebrow: "VIETNAM ERA",
      heading: "Agent Orange additions.",
      paragraphs: ["The PACT Act added two Agent Orange presumptive conditions, high blood pressure and monoclonal gammopathy of undetermined significance (MGUS), and these presumptive locations:"],
      bullets: [
        "Any U.S. or Royal Thai military base in Thailand, January 9, 1962 through June 30, 1976",
        "Laos, December 1, 1965 through September 30, 1969",
        "Cambodia at Mimot or Krek, Kampong Cham Province, April 16 through April 30, 1969",
        "Guam or American Samoa or their territorial waters, January 9, 1962 through July 31, 1980",
        "Johnston Atoll or a ship that called there, January 1, 1972 through September 30, 1977",
      ],
      after: ["These are additions, not the full list of Agent Orange locations or conditions. The PACT Act also added radiation response efforts at Enewetak Atoll, Palomares and Thule."],
      links: [L("VA.gov: Agent Orange exposure and compensation", va("disability/eligibility/hazardous-materials-exposure/agent-orange/")), L("VA.gov: the PACT Act and your benefits", va("resources/the-pact-act-and-your-va-benefits/")), L("Hypertension rating criteria", `${SITE_URL}/conditions/hypertension`)],
    },
    {
      id: "what-to-file",
      eyebrow: "WHAT TO FILE",
      heading: "New claim or supplemental claim.",
      bullets: [
        "Never claimed the condition: file a disability claim.",
        "Denied before, and the condition is now presumptive: VA encourages a Supplemental Claim.",
        "Claim already pending: VA says you do not need to do anything; it will consider the presumption.",
        "Not ready yet: an intent to file can protect a potential effective date while you gather records.",
      ],
      after: ["VA also offers toxic exposure screenings to every veteran enrolled in VA health care. Survivors may have their own benefits, including Dependency and Indemnity Compensation."],
      links: [L("VA.gov: supplemental claims", va("decision-reviews/supplemental-claim/")), L("VA.gov: your intent to file", va("resources/your-intent-to-file-a-va-claim/")), L("How to file a VA disability claim", `${SITE_URL}/va-claim-guide`)],
    },
  ],
};

const DBQ = {
  path: "/dbq-guide",
  title: "VA DBQ Guide: Disability Benefits Questionnaires | ESBE",
  h1: "Disability Benefits Questionnaires (DBQs)",
  description:
    "What a VA DBQ is, which DBQs your own health care provider can fill out, which are not for public use, what VA says about cost and authenticity, and how DBQs relate to the C&P exam.",
  crumb: "DBQ guide",
  eyebrow: "MEDICAL EVIDENCE GUIDE",
  sections: [
    {
      id: "what",
      eyebrow: "THE BASICS",
      heading: "A structured medical form.",
      paragraphs: [
        "A Disability Benefits Questionnaire collects the medical information VA needs to decide a disability claim. Its questions follow what the rating schedule measures. VA publishes many of them so your own health care provider can complete one and you can submit it as evidence.",
        "A DBQ is evidence, not a decision. VA weighs it with everything else in the file and may still schedule its own exam.",
      ],
      links: [L("VBA: public Disability Benefits Questionnaires", DBQ_URL)],
    },
    {
      id: "rules",
      eyebrow: "BEFORE YOU PAY ANYONE",
      heading: "What VA says.",
      bullets: [
        "VA does not pay or reimburse costs of completing or submitting a DBQ.",
        "In most instances you are entitled to a no-cost disability examination by VA. If VA schedules an exam, you must report for it.",
        "The clinician completes every information block at the bottom, then signs and dates the form.",
        "VA reserves the right to confirm the authenticity of all DBQs.",
      ],
      links: [L("VBA: public Disability Benefits Questionnaires", DBQ_URL)],
    },
    {
      id: "public",
      eyebrow: "WHICH FORM",
      heading: "Common public DBQs.",
      table: {
        caption: "Selected public DBQs and the matching guide here",
        head: ["Condition", "DBQ name", "Guide"],
        rows: [
          ["Sleep apnea", "Sleep Apnea", "/conditions/sleep-apnea"],
          ["Migraine", "Headaches (including Migraines)", "/conditions/migraines"],
          ["GERD", "Esophageal Disorders", "/conditions/gerd"],
          ["High blood pressure", "Hypertension", "/conditions/hypertension"],
          ["IBS", "Intestinal Conditions", "/conditions/ibs"],
          ["Sinusitis, rhinitis", "Sinusitis, Rhinitis and Other Conditions of the Nose, Throat, Larynx and Pharynx", "/conditions/sinusitis"],
          ["Mental health, PTSD review", "Mental Disorders; PTSD Review", "/conditions/ptsd"],
          ["Back and neck", "Back (Thoracolumbar Spine); Neck (Cervical Spine)", ""],
          ["Knee", "Knee and Lower Leg", ""],
        ],
      },
      after: [`The full list is on the VBA page. That page showed a last update of September 15, 2025 when read on ${READ}.`],
      links: [L("VBA: full list and downloads", DBQ_URL)],
    },
    {
      id: "not-public",
      eyebrow: "NOT PUBLIC",
      heading: "DBQs your own provider cannot use.",
      paragraphs: ["VA says these are not available for public use because of regulatory limits or specialized training:"],
      bullets: ["Initial Post Traumatic Stress Disorder (PTSD)", "Hearing Loss and Tinnitus", "Initial Evaluation of Residuals of Traumatic Brain Injury", "Review Evaluation of Residuals of Traumatic Brain Injury", "Cold Injury Residuals", "Former POW Protocol", "General Medical (compensation and pension)", "Gulf War General Medical Examination", "Medical Opinion", "Separation Health Assessment, Part B"],
      links: [L("VBA: public Disability Benefits Questionnaires", DBQ_URL)],
    },
    {
      id: "cp-exam",
      eyebrow: "C&P EXAM",
      heading: "DBQs and the claim exam.",
      paragraphs: [
        "At a claim exam the examiner may ask questions from the DBQ for each condition you are claiming. Not every claim needs an exam: when the file already holds enough medical evidence, VA can decide from the records. If you need to reschedule, give at least 48 hours notice.",
      ],
      links: [L("VA.gov: VA claim exam (C&P exam)", va("disability/va-claim-exam/")), L("How to file a VA disability claim", `${SITE_URL}/va-claim-guide`)],
    },
  ],
};

const linkTo = (p) => L(p.h1, `${SITE_URL}${p.path}`);
const HUB = {
  path: "/va-guides",
  title: "VA Disability Rating Guides and Calculator | ESBE",
  h1: "VA disability rating guides",
  description:
    "Plain-language, source-cited guides to VA disability ratings: combined-rating calculator, condition criteria, TDIU, the PACT Act and DBQs, from a 501(c)(3) nonprofit.",
  crumb: "Guides",
  eyebrow: "VETERAN SUPPORT • GUIDES",
  sections: [
    {
      id: "tools",
      eyebrow: "START HERE",
      heading: "Calculator and claim basics.",
      links: [linkTo(CALCULATOR), L("How to file a VA disability claim, step by step", `${SITE_URL}/va-claim-guide`), L("Nexus letters", `${SITE_URL}/nexus-letter`)],
    },
    { id: "conditions", eyebrow: "CONDITIONS", heading: "Rating criteria by condition.", links: CONDITIONS.map(linkTo) },
    { id: "topics", eyebrow: "TOPICS", heading: "Unemployability, exposure and evidence.", links: [linkTo(TDIU), linkTo(PACT), linkTo(DBQ)] },
  ],
};

export const GUIDE_PAGES = [HUB, CALCULATOR, ...CONDITIONS, TDIU, PACT, DBQ].map((page) => ({
  ...page,
  mdPath: `${page.path}.md`,
  aiSummary: page.description,
  lastUpdated: UPDATED,
  related: [
    L("VA disability calculator", `${SITE_URL}/va-disability-calculator`),
    L("All VA rating guides", `${SITE_URL}/va-guides`),
    L("How to file a VA disability claim", `${SITE_URL}/va-claim-guide`),
    L("AIVA Claims — create your free account", "https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&utm_medium=nonprofit_site&utm_campaign=guide_cta"),
  ].filter((l) => l.url !== `${SITE_URL}${page.path}`),
}));

// ---- HTML ----
const h = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const href = (url) => (url.startsWith(SITE_URL) ? url.slice(SITE_URL.length) || "/" : url);
const linkList = (links = []) =>
  links.length ? `<ul class="guide-links">${links.map((l) => `<li><a href="${h(href(l.url))}">${h(l.text)} <span aria-hidden="true">↗</span></a></li>`).join("")}</ul>` : "";
const paras = (list = []) => list.map((p) => `<p>${h(p)}</p>`).join("");
const cellHtml = (value) => (value.startsWith("/") ? `<a href="${h(value)}">Read <span class="sr-only">${h(value.split("/").pop())} </span>guide</a>` : h(value));
const tableHtml = (t) =>
  `<div class="table-scroll" tabindex="0" role="region" aria-label="${h(t.caption)}"><table class="data-table"><caption>${h(t.caption)}</caption><thead><tr>${t.head.map((c) => `<th scope="col">${h(c)}</th>`).join("")}</tr></thead><tbody>${t.rows.map((r) => `<tr>${r.map((c) => `<td>${cellHtml(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

const ratingOptions = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
  .map((n) => `<option value="${n}">${n ? `${n}%` : "Choose"}</option>`)
  .join("");
const calculatorHtml = () => `<noscript><p>The calculator needs JavaScript. The method and the rate tables below work without it.</p></noscript>
<div class="calc" id="va-calc" hidden>
<fieldset><legend>Your ratings</legend>
<ul data-rows></ul>
<template><li class="calc-row"><label><span>Rating <span data-n></span></span><select name="rating">${ratingOptions}</select></label><label>Arm or leg<select name="limb"><option value="none">Neither</option><option value="leftArm">Left arm</option><option value="rightArm">Right arm</option><option value="leftLeg">Left leg</option><option value="rightLeg">Right leg</option></select></label><button type="button" data-remove>Remove</button></li></template>
<p><button type="button" data-add>Add a rating</button></p>
</fieldset>
<fieldset><legend>Dependents (count at 30% and higher)</legend>
<div class="calc-row">
<label class="calc-check"><input type="checkbox" name="spouse">Spouse</label>
<label class="calc-check"><input type="checkbox" name="spouseAA">Spouse receives Aid and Attendance</label>
<label>Dependent parents<input type="number" name="parents" min="0" max="2" value="0" inputmode="numeric"></label>
<label>Children under 18<input type="number" name="childrenUnder18" min="0" max="20" value="0" inputmode="numeric"></label>
<label>Children 18+ in school<input type="number" name="childrenSchool" min="0" max="20" value="0" inputmode="numeric"></label>
</div></fieldset>
<div class="calc-result" data-result aria-live="polite"></div>
</div>
<script type="application/json" id="va-rates">${JSON.stringify(rates)}</script>`;

const sectionHtml = (s, i) => `<section class="guide-section" id="${s.id}" aria-labelledby="${s.id}-title">
<div><p class="section-mark">${String(i + 1).padStart(2, "0")}</p><a class="permalink" href="#${s.id}" aria-label="Copy link to ${h(s.heading)}">#</a></div>
<div class="guide-body"><p class="eyebrow">${h(s.eyebrow)}</p><h2 id="${s.id}-title">${h(s.heading)}</h2>${paras(s.paragraphs)}${s.widget ? calculatorHtml() : ""}${s.bullets ? `<ul>${s.bullets.map((b) => `<li>${h(b)}</li>`).join("")}</ul>` : ""}${s.table ? tableHtml(s.table) : ""}${(s.moreTables || []).map(tableHtml).join("")}${paras(s.after)}${linkList(s.links)}</div>
</section>`;

const jsonLd = (value) => `<script type="application/ld+json">${JSON.stringify(value).replace(/</g, "\\u003c")}</script>`;

export function renderGuideHtml(page, year = new Date().getFullYear()) {
  const url = `${SITE_URL}${page.path}`;
  const crumbs = [["Home", "/"], ...(page.path === "/va-guides" ? [] : [["Guides", "/va-guides"]]), [page.crumb, page.path]];
  const signup = `https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&amp;utm_medium=nonprofit_site&amp;utm_campaign=${page.calculator ? "calculator_cta" : "guide_cta"}`;
  return `<!doctype html>
<html lang="en">
  <head>
    <link rel="webmcp" href="/.well-known/webmcp.json" type="application/json">
    <!-- Google tag (gtag.js) - GA4 ESBE Incorporated -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-YLVSKGE4LT"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('set', 'allow_ad_personalization_signals', false);
      gtag('config', 'G-YLVSKGE4LT');
      gtag('config', 'AW-18515418870');
    </script>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="${h(page.description)}" />
    <meta name="theme-color" content="#12352d" />
    <link rel="canonical" href="${url}" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="ESBE Incorporated" />
    <meta property="og:title" content="${h(page.title)}" />
    <meta property="og:description" content="${h(page.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${SITE_URL}/og.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:type" content="image/png" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="stylesheet" href="/styles.css" />
    <title>${h(page.title)}</title>
    <meta name="ai-summary" content="${h(page.aiSummary)}" />
    <link rel="alternate" type="text/markdown" href="${SITE_URL}${page.mdPath}" />
    ${jsonLd({ "@context": "https://schema.org", "@type": "NGO", "@id": `${SITE_URL}/#organization`, name: "ESBE Incorporated", legalName: "ESBE Incorporated", url: `${SITE_URL}/`, taxID: "87-1218291", email: "help@esbeincorporated.org", sameAs: ["https://projects.propublica.org/nonprofits/organizations/871218291", "https://app.candid.org/profile/16614286/esbe-incorporated/", "https://www.every.org/esbe-incorporated"] })}
    ${jsonLd({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE_URL}${path}` })) })}
  </head>
  <body>
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header">
      <a class="wordmark" href="/" aria-label="ESBE Incorporated home">ESBE <span>INC.</span></a>
      <nav aria-label="Primary navigation">
        <a href="/#mission">Mission</a><a href="/about">About</a><a href="/programs">Programs</a><a href="/va-guides">VA guides</a><a href="/community">Community</a><a href="/donate">Donate</a><a href="/#transparency">Transparency</a><a href="/contact">Contact</a>
      </nav>
      <a class="header-cta" data-carry-params href="https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&amp;utm_medium=nonprofit_site&amp;utm_campaign=header_cta">AIVA Claims — free help for veterans <span aria-hidden="true">↗</span></a>
    </header>
    <main id="main">
      <nav aria-label="Breadcrumb" class="breadcrumb"><ol>${crumbs.map(([name, path], i) => (i === crumbs.length - 1 ? `<li aria-current="page">${h(name)}</li>` : `<li><a href="${path}">${h(name)}</a></li>`)).join("")}</ol></nav>
      <section class="guide-hero" aria-labelledby="page-title">
        <p class="eyebrow">${h(page.eyebrow)}</p>
        <h1 id="page-title">${h(page.h1)}</h1>
        <p class="lede">${h(page.description)}</p>
        <p class="hero-note">General educational information, not legal, medical or benefits advice. This is not a government website. ESBE Incorporated is not affiliated with the U.S. Department of Veterans Affairs, does not decide or file claims, and cannot promise any result. Last updated ${READ}.</p>
      </section>
${page.sections.map(sectionHtml).join("\n")}
      <section class="guide-cta" aria-labelledby="cta-title">
        <h2 id="cta-title">Prepare your own claim, free.</h2>
        <p>AIVA Claims is a charitable program of ESBE Incorporated: free, donor-funded help preparing your VA disability claim. You review, edit, and file everything yourself. VA-accredited representatives can also help you.</p>
        <p><a class="button light" data-carry-params href="${signup}">Create your free account <span aria-hidden="true">→</span></a></p>
        ${linkList([L("VA.gov: get help from an accredited representative", va("get-help-from-accredited-representative/")), L("All VA rating guides", `${SITE_URL}/va-guides`), L("VA disability calculator", `${SITE_URL}/va-disability-calculator`)])}
      </section>
    </main>
    <footer><div class="footer-brand">ESBE INCORPORATED</div><p>${h(DISCLOSURE)} <a href="${DETERMINATION}" rel="noreferrer">IRS determination letter</a></p><p>Registered address: 1070 Bridgeview Way, Apt 1010, San Francisco, CA 94158</p><div><span>© ${year} ESBE Incorporated</span><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/">Back to home ↑</a></div></footer>
    ${page.calculator ? '<script type="module" src="/va-calc-ui.js"></script>\n    ' : ""}<script type="module" src="/webmcp-tools.js"></script>
    <script type="module" src="/webmcp.js"></script>
    <script type="module" src="/ads.js"></script>
  </body>
</html>`;
}
