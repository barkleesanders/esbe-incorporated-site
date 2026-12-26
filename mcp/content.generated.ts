// DO NOT EDIT — generated from ../ai-readable.js by mcp/build-content.mjs.
// Every string here is the site's own published copy, carried across so the
// MCP tools and the HTML pages can never disagree. Regenerate with:
//   node mcp/build-content.mjs

export interface SiteInfo {
  name: string;
  url: string;
  description: string;
  email: string;
  phone: string;
  taxId: string;
  determinationLetter: string;
  disclosure: string;
}

export interface ContentLink {
  text: string;
  url: string;
}

export interface PageTable {
  caption: string;
  head: string[];
  rows: string[][];
}

export interface PageSection {
  heading: string;
  id?: string;
  eyebrow?: string;
  after?: string[];
  widget?: boolean;
  table?: PageTable;
  moreTables?: PageTable[];
  paragraphs?: string[];
  bullets?: string[];
  facts?: [string, string][];
  links?: ContentLink[];
}

export interface PageEntry {
  path: string;
  mdPath: string;
  title: string;
  h1: string;
  description: string;
  aiSummary: string;
  lastUpdated: string;
  crumb?: string;
  eyebrow?: string;
  calculator?: boolean;
  sections: PageSection[];
  related: ContentLink[];
}

export const SITE: SiteInfo = {
  "name": "ESBE Incorporated",
  "url": "https://esbeincorporated.org",
  "description": "ESBE Incorporated is a 501(c)(3) nonprofit advancing veteran support and public-interest access to government-facing services.",
  "email": "help@esbeincorporated.org",
  "phone": "(802) 715-3723",
  "taxId": "87-1218291",
  "determinationLetter": "https://apps.irs.gov/pub/epostcard/dl/FinalLetter_87-1218291_ESBEINCORPORATED_05012026_v1.0.pdf",
  "disclosure": "ESBE Incorporated is a 501(c)(3) nonprofit organization, EIN 87-1218291. AIVA Claims is a charitable program of ESBE Incorporated. ESBE Tech is a separate for-profit technology company. ESBE Incorporated is not affiliated with or endorsed by the U.S. Department of Veterans Affairs."
};

export const PAGES: PageEntry[] = [
  {
    "path": "/",
    "mdPath": "/index.md",
    "title": "ESBE Incorporated | Veteran support and public-interest work",
    "h1": "Public-interest work that helps people move forward",
    "description": "ESBE Incorporated is a 501(c)(3) nonprofit advancing veteran support and public-interest access to government-facing services.",
    "aiSummary": "ESBE Incorporated is a 501(c)(3) nonprofit (EIN 87-1218291) advancing veteran support — through its AIVA Claims program, which helps veterans prepare VA disability claims for free — and public-interest access to government-facing services.",
    "lastUpdated": "2026-11-23",
    "sections": [
      {
        "heading": "About",
        "paragraphs": [
          "ESBE Incorporated builds practical tools and clear information for veterans and people navigating government-facing services.",
          "AIVA Claims is a program of ESBE Incorporated. ESBE Tech provides separate technical infrastructure. ESBE is independent and does not speak for or act on behalf of any government agency."
        ]
      },
      {
        "heading": "Our mission",
        "paragraphs": [
          "Public systems should be easier to use when the stakes are high.",
          "We make information easier to understand and help people prepare for the next right step. Our work supports veterans and strengthens public-interest access to government-facing services through clarity, privacy, and accessible technology."
        ]
      },
      {
        "heading": "AIVA Claims (veteran support)",
        "paragraphs": [
          "Free, donor-funded help preparing your VA disability claim. You review, edit, and file everything yourself."
        ],
        "bullets": [
          "Create your free account",
          "Upload your records",
          "Review your draft claim package",
          "File it yourself with the VA"
        ]
      },
      {
        "heading": "Public-interest services",
        "paragraphs": [
          "Accessible technology and plain-language information that help people understand and use government-facing services."
        ]
      },
      {
        "heading": "Selected civic projects",
        "paragraphs": [
          "These independent public projects make government-facing information and reporting paths more understandable. They do not represent or act for a government agency."
        ],
        "links": [
          {
            "text": "Hospital Ledger — a public-good resource for exploring hospital price files published under federal transparency requirements (live)",
            "url": "https://hospitalledger.com"
          },
          {
            "text": "SF Permit Navigator — a plain-language permit-path prototype that identifies where an official city system is required (prototype)",
            "url": "https://sf-permit-detector.barkleesanders.workers.dev"
          },
          {
            "text": "ImproveBayArea — one public reporting form that routes Bay Area requests to the appropriate official 311 service (live)",
            "url": "https://improvebayarea.com"
          },
          {
            "text": "NPS Report — a public tool for reporting maintenance and safety concerns through National Park Service contact paths (live)",
            "url": "https://nps-report.barkleesanders.workers.dev"
          },
          {
            "text": "SF Income Verify — a privacy-first income-verification prototype for San Francisco affordable housing; not affiliated with MOHCD (prototype)",
            "url": "https://sf-income-verify.barkleesanders.workers.dev/#how-it-works"
          },
          {
            "text": "Treasure Island Power — a public outage tracker documenting Treasure Island power failures and related accountability work (live)",
            "url": "https://www.treasureislandsfpoweroutages.com"
          },
          {
            "text": "ESBE Tech — independent infrastructure projects by Barklee Sanders",
            "url": "https://esbe.tech"
          }
        ]
      },
      {
        "heading": "Transparency",
        "facts": [
          [
            "Organization",
            "ESBE Incorporated"
          ],
          [
            "Federal tax ID",
            "87-1218291"
          ],
          [
            "Federal status",
            "501(c)(3) nonprofit organization"
          ],
          [
            "Registered address",
            "1070 Bridgeview Way, Apt 1010, San Francisco, CA 94158"
          ],
          [
            "Public purpose",
            "Veteran support and public-interest access to government-facing services."
          ],
          [
            "Program relationship",
            "AIVA Claims is a program of ESBE Incorporated."
          ],
          [
            "Government relationship",
            "Independent nonprofit; not a government agency."
          ]
        ],
        "links": [
          {
            "text": "Read the IRS determination letter",
            "url": "https://apps.irs.gov/pub/epostcard/dl/FinalLetter_87-1218291_ESBEINCORPORATED_05012026_v1.0.pdf"
          },
          {
            "text": "Search the IRS Tax Exempt Organization Search",
            "url": "https://apps.irs.gov/app/eos/"
          },
          {
            "text": "Request governance or filing information",
            "url": "mailto:help@esbeincorporated.org?subject=ESBE%20Incorporated%20transparency%20request"
          }
        ]
      },
      {
        "heading": "Contact",
        "paragraphs": [
          "For public inquiries, governance requests, and nonprofit correspondence, reach us by email or phone.",
          "Email: help@esbeincorporated.org · Phone: (802) 715-3723",
          "Mailing and registered address: ESBE Incorporated, 1070 Bridgeview Way, Apt 1010, San Francisco, CA 94158.",
          "ESBE Incorporated is a 501(c)(3) nonprofit organization, EIN 87-1218291. AIVA Claims is a charitable program of ESBE Incorporated. ESBE Tech is a separate for-profit technology company. ESBE Incorporated is not affiliated with or endorsed by the U.S. Department of Veterans Affairs."
        ]
      }
    ],
    "related": [
      {
        "text": "Community — Treasure Island community work",
        "url": "https://esbeincorporated.org/community"
      },
      {
        "text": "Donate to ESBE Incorporated",
        "url": "https://esbeincorporated.org/donate"
      },
      {
        "text": "About ESBE Incorporated",
        "url": "https://esbeincorporated.org/about"
      },
      {
        "text": "Contact ESBE Incorporated",
        "url": "https://esbeincorporated.org/contact"
      },
      {
        "text": "AIVA Claims — create your free account",
        "url": "https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&utm_medium=nonprofit_site&utm_campaign=programs_cta"
      }
    ]
  },
  {
    "path": "/donate",
    "mdPath": "/donate.md",
    "title": "Donate | ESBE Incorporated",
    "h1": "Free help for veterans, funded by people who give",
    "description": "Donate to ESBE Incorporated, a 501(c)(3) nonprofit. Your gift funds free VA claims help for veterans through AIVA Claims.",
    "aiSummary": "Donate to ESBE Incorporated, a 501(c)(3) nonprofit. Your gift funds free VA claims help for veterans through AIVA Claims.",
    "lastUpdated": "2026-10-15",
    "sections": [
      {
        "heading": "What your gift does",
        "paragraphs": [
          "AIVA Claims — ESBE's veteran support program — helps veterans understand and prepare VA disability claims at no cost to them. Donations pay for that work: the tools, the technology, and the time, so veterans never have to.",
          "Giving is processed securely by Every.org. ESBE Incorporated is an independent nonprofit and is not affiliated with the U.S. Department of Veterans Affairs.",
          "AIVA Claims: free, donor-funded help preparing VA disability claims. Veterans review, edit, and file everything themselves — your gift keeps it that way.",
          "No cost to veterans · 501(c)(3) nonprofit, EIN 87-1218291 · CA Charity Registration CT0403243 · Not affiliated with the U.S. Department of Veterans Affairs"
        ],
        "links": [
          {
            "text": "Donate now (Every.org, one-time)",
            "url": "https://www.every.org/esbe-incorporated?frequency=once#/donate/pay"
          },
          {
            "text": "Give monthly (Every.org)",
            "url": "https://www.every.org/esbe-incorporated?frequency=monthly#/donate/pay"
          }
        ]
      },
      {
        "heading": "Transparency",
        "facts": [
          [
            "Organization",
            "ESBE Incorporated"
          ],
          [
            "Federal tax ID",
            "87-1218291"
          ],
          [
            "Federal status",
            "501(c)(3) nonprofit organization"
          ],
          [
            "CA charity registration",
            "CT0403243"
          ],
          [
            "Giving processed by",
            "Every.org"
          ],
          [
            "Program relationship",
            "AIVA Claims is a program of ESBE Incorporated."
          ]
        ],
        "links": [
          {
            "text": "Read the IRS determination letter",
            "url": "https://apps.irs.gov/pub/epostcard/dl/FinalLetter_87-1218291_ESBEINCORPORATED_05012026_v1.0.pdf"
          },
          {
            "text": "Search the IRS Tax Exempt Organization Search",
            "url": "https://apps.irs.gov/app/eos/"
          },
          {
            "text": "Ask about sponsorships and grants",
            "url": "mailto:help@esbeincorporated.org?subject=ESBE%20Incorporated%20sponsorship%20or%20grant%20inquiry"
          }
        ]
      }
    ],
    "related": [
      {
        "text": "ESBE Incorporated home",
        "url": "https://esbeincorporated.org/"
      }
    ]
  },
  {
    "path": "/community",
    "mdPath": "/community.md",
    "title": "Treasure Island Community Work | ESBE Incorporated",
    "h1": "Dependable power is a community issue on Treasure Island",
    "description": "ESBE Incorporated's community work on Treasure Island: public documentation of power outages and plain-language paths to official reporting channels for residents.",
    "aiSummary": "ESBE Incorporated's community work on Treasure Island: public documentation of power outages and plain-language paths to official reporting channels for residents.",
    "lastUpdated": "2026-10-24",
    "sections": [
      {
        "heading": "About this work",
        "paragraphs": [
          "ESBE Incorporated supports public documentation and accountability work for Treasure Island residents. The goal is practical: make outage information easier to find, understand, and act on for the people who live on the island.",
          "ESBE Incorporated is an independent nonprofit. It is not a government agency and does not speak for the City and County of San Francisco, the San Francisco Public Utilities Commission, or the Treasure Island Development Authority."
        ]
      },
      {
        "heading": "Why it matters",
        "paragraphs": [
          "An island community feels every outage.",
          "When the power fails, households, small businesses, and neighbors who rely on electricity are affected together. A clear public record of what happened, and a clear path to the right official channel, helps residents ask for reliable service with facts in hand."
        ]
      },
      {
        "heading": "Community resources",
        "paragraphs": [
          "Treasure Island Power: a public outage tracker documenting Treasure Island power failures and related accountability work. Its records are community-compiled and are not a live power feed. It is an independent public project and is not affiliated with SFPUC or TIDA.",
          "For an emergency, call 911."
        ],
        "links": [
          {
            "text": "Treasure Island Power — the public record of outages and related accountability work for Treasure Island",
            "url": "https://www.treasureislandsfpoweroutages.com"
          },
          {
            "text": "Report an outage — through Improve Bay Area or San Francisco 311",
            "url": "https://www.treasureislandsfpoweroutages.com/report"
          },
          {
            "text": "Resident resources — emergency alerts, claim forms, advocacy tools, and press coverage for Treasure Island residents",
            "url": "https://www.treasureislandsfpoweroutages.com/resources"
          },
          {
            "text": "Record requests — public records requests filed in the Treasure Island and Yerba Buena Island grid investigation",
            "url": "https://www.treasureislandsfpoweroutages.com/records"
          },
          {
            "text": "Infrastructure map — an interactive map of Treasure Island grid infrastructure and outage history",
            "url": "https://www.treasureislandsfpoweroutages.com/map"
          },
          {
            "text": "Power quality log — voltage sags, swells, transients, and interruptions recorded by a power-quality meter on Treasure Island",
            "url": "https://www.treasureislandsfpoweroutages.com/power-quality"
          }
        ]
      },
      {
        "heading": "Transparency",
        "facts": [
          [
            "Organization",
            "ESBE Incorporated"
          ],
          [
            "Federal tax ID",
            "87-1218291"
          ],
          [
            "Federal status",
            "501(c)(3) nonprofit organization"
          ],
          [
            "Government relationship",
            "Independent nonprofit; not a government agency."
          ]
        ],
        "links": [
          {
            "text": "Read the IRS determination letter",
            "url": "https://apps.irs.gov/pub/epostcard/dl/FinalLetter_87-1218291_ESBEINCORPORATED_05012026_v1.0.pdf"
          },
          {
            "text": "Contact us about this work",
            "url": "mailto:help@esbeincorporated.org?subject=ESBE%20Incorporated%20community%20inquiry"
          }
        ]
      }
    ],
    "related": [
      {
        "text": "ESBE Incorporated home",
        "url": "https://esbeincorporated.org/"
      },
      {
        "text": "Support ESBE's work — donate",
        "url": "https://esbeincorporated.org/donate"
      }
    ]
  },
  {
    "path": "/va-claim-guide",
    "mdPath": "/va-claim-guide.md",
    "title": "How to File a VA Disability Claim | ESBE Incorporated",
    "h1": "How to file a VA disability claim, step by step",
    "description": "A plain-language guide to filing a VA disability claim: who can file, how to protect your effective date, the evidence VA looks for, how to file VA Form 21-526EZ, what happens at the C&P exam, and what to do after a decision — with free preparation help from AIVA Claims.",
    "aiSummary": "A plain-language guide to filing a VA disability claim: who can file, how to protect your effective date, the evidence VA looks for, how to file VA Form 21-526EZ, what happens at the C&P exam, and what to do after a decision — with free preparation help from AIVA Claims.",
    "lastUpdated": "2026-11-22",
    "sections": [
      {
        "heading": "Who can file",
        "paragraphs": [
          "You can file a claim for VA disability compensation if you have a current medical condition that was caused by — or made worse by — your military service. You do not need to be retired, and the condition does not need to have been treated while you were serving. What VA looks for is evidence connecting the condition to your service.",
          "This guide covers the standard disability claim process in general terms. It is general information, not legal or benefits advice, and it cannot cover every situation — claims for survivors' benefits, pension, and education benefits follow different rules."
        ]
      },
      {
        "heading": "Step 1 — Protect your effective date",
        "paragraphs": [
          "If you plan to file but are not ready yet, submit an intent to file — VA Form 21-0966 — online at VA.gov, by phone, or by mail. An intent to file generally gives you up to one year to complete and submit your claim while keeping the earlier date as your potential effective date, which is the date VA uses when it calculates any back pay.",
          "You can have only one intent to file open at a time, and it expires if the claim is not completed within the year."
        ]
      },
      {
        "heading": "Step 2 — Gather your evidence",
        "paragraphs": [
          "VA decides claims on evidence. Before you file, gather what you have; you can also tell VA where your records are. The most useful evidence usually includes:",
          "VA has a duty to help you obtain federal records, including your service treatment records and VA treatment records. Private medical records are your responsibility unless you give VA the details and signed authorization it needs to request them."
        ],
        "bullets": [
          "Your DD214 or other separation documents",
          "Service treatment records from your time in service",
          "VA medical records and private treatment records for the condition",
          "A current diagnosis from a medical provider",
          "Statements from fellow service members (often called buddy statements) and from family members who know the condition's history",
          "A medical opinion linking the condition to your service — a nexus letter — when the connection is not already clear in the records"
        ]
      },
      {
        "heading": "Step 3 — File the claim",
        "paragraphs": [
          "Most veterans file VA Form 21-526EZ, the standard application for disability compensation. You can file online at VA.gov, by mail to VA's claims intake center, or in person at a VA regional office.",
          "You do not have to do it alone: accredited veterans service organizations (VSOs) help for free, and accredited attorneys and claims agents can also help. By law, no one may charge you a fee for help with an initial claim."
        ]
      },
      {
        "heading": "Step 4 — The C&P exam",
        "paragraphs": [
          "After you file, VA may schedule a Compensation and Pension (C&P) exam. The exam is not treatment. The examiner reviews your records, examines you, and gives VA a medical opinion about your condition and whether it is connected to your service.",
          "Attending matters: if you miss the exam without rescheduling, VA can decide the claim without that evidence. Describe how the condition affects your daily life and your work in concrete terms, including your worst days, not just the day of the exam."
        ]
      },
      {
        "heading": "Step 5 — VA decides, and what happens next",
        "paragraphs": [
          "VA sends a rating decision listing each condition, whether it is service-connected, and the disability rating assigned to it. Ratings for separate conditions are combined using VA's combined ratings table — they are not simply added together.",
          "If you disagree with any part of the decision, you generally have one year from the decision date to act while preserving your place: file a Supplemental Claim with new and relevant evidence, request a Higher-Level Review of the existing record, or appeal to the Board of Veterans' Appeals. Each path has different rules about evidence and timing, so choose deliberately."
        ]
      },
      {
        "heading": "How AIVA Claims helps",
        "paragraphs": [
          "AIVA Claims is a charitable program of ESBE Incorporated. It helps veterans understand and prepare VA disability claims at no cost: organizing records, making sense of the process, and preparing a claim package you can stand behind. You review, edit, and file everything yourself."
        ],
        "links": [
          {
            "text": "Create your free AIVA Claims account",
            "url": "https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&utm_medium=nonprofit_site&utm_campaign=programs_cta"
          },
          {
            "text": "Nexus letters — what they are and when a claim needs one",
            "url": "https://esbeincorporated.org/nexus-letter"
          }
        ]
      },
      {
        "heading": "Transparency",
        "facts": [
          [
            "Organization",
            "ESBE Incorporated"
          ],
          [
            "Federal tax ID",
            "87-1218291"
          ],
          [
            "Federal status",
            "501(c)(3) nonprofit organization"
          ],
          [
            "Program relationship",
            "AIVA Claims is a program of ESBE Incorporated."
          ]
        ],
        "links": [
          {
            "text": "Read the IRS determination letter",
            "url": "https://apps.irs.gov/pub/epostcard/dl/FinalLetter_87-1218291_ESBEINCORPORATED_05012026_v1.0.pdf"
          },
          {
            "text": "Contact us about this guide",
            "url": "mailto:help@esbeincorporated.org?subject=ESBE%20Incorporated%20VA%20claim%20guide%20inquiry"
          }
        ]
      }
    ],
    "related": [
      {
        "text": "Nexus letters — what they are and when a claim needs one",
        "url": "https://esbeincorporated.org/nexus-letter"
      },
      {
        "text": "ESBE Incorporated home",
        "url": "https://esbeincorporated.org/"
      },
      {
        "text": "AIVA Claims — create your free account",
        "url": "https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&utm_medium=nonprofit_site&utm_campaign=programs_cta"
      }
    ]
  },
  {
    "path": "/nexus-letter",
    "mdPath": "/nexus-letter.md",
    "title": "Nexus Letters for VA Disability Claims | ESBE Incorporated",
    "h1": "Nexus letters: connecting your condition to your service",
    "description": "What a nexus letter is, when a VA disability claim needs one, what makes a medical nexus opinion credible, and how AIVA Claims — a program of ESBE Incorporated — helps veterans organize the records behind one, for free.",
    "aiSummary": "What a nexus letter is, when a VA disability claim needs one, what makes a medical nexus opinion credible, and how AIVA Claims — a program of ESBE Incorporated — helps veterans organize the records behind one, for free.",
    "lastUpdated": "2026-11-22",
    "sections": [
      {
        "heading": "What a nexus letter is",
        "paragraphs": [
          "To grant service connection, VA generally looks for three things: a current, diagnosed condition; an event, injury, illness, or symptom during your service; and a link between the two. That link is the nexus.",
          "A nexus letter is a written medical opinion, from a qualified medical professional, that explains the link. It gives the professional's opinion on whether your current condition is connected to your service — and, just as important, the reasoning and the records behind that opinion."
        ]
      },
      {
        "heading": "When a claim needs one",
        "paragraphs": [
          "A nexus opinion matters most when the connection between service and condition needs a medical explanation. That is often the case when:",
          "When the connection is already plain in the records — for example, an injury documented in service and treated continuously ever since — VA may grant service connection without one."
        ],
        "bullets": [
          "The condition was not diagnosed or documented while you were serving",
          "You are claiming a secondary condition — one caused or made worse by an already service-connected condition",
          "VA denied an earlier claim because the connection to service was not shown",
          "The condition was first diagnosed years after separation",
          "Your service records are incomplete"
        ]
      },
      {
        "heading": "What makes a nexus opinion credible",
        "paragraphs": [
          "VA weighs a medical opinion by the reasoning and records behind it. A short letter that states a conclusion with no rationale and no sign the writer saw your records usually carries little weight. A credible nexus opinion:"
        ],
        "bullets": [
          "Comes from a medical professional qualified to speak to the condition",
          "States that the writer reviewed your relevant records — service treatment records and your treatment history",
          "Gives a clear opinion in VA's standard terms: whether the condition is 'at least as likely as not' connected to service — VA's way of describing a probability of 50 percent or better",
          "Explains the medical reasoning instead of stating a bare conclusion",
          "Addresses your specific condition and history, not a generic template"
        ]
      },
      {
        "heading": "What a nexus letter cannot do",
        "paragraphs": [
          "A nexus letter is evidence, not a decision. VA makes the final call on service connection and on your rating, and no letter can guarantee an outcome. Be cautious of anyone who promises a specific result, or who offers to write an opinion about you without reviewing your records.",
          "AIVA Claims does not write medical opinions — those come from medical professionals. What we do is help you prepare everything around one."
        ]
      },
      {
        "heading": "How AIVA Claims helps",
        "paragraphs": [
          "AIVA Claims is a charitable program of ESBE Incorporated. We help veterans prepare VA disability claims for free: understanding when a claim needs a nexus opinion, organizing the service and medical records a medical professional would need to review, and preparing your claim package. You review, edit, and file everything yourself."
        ],
        "links": [
          {
            "text": "Create your free AIVA Claims account",
            "url": "https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&utm_medium=nonprofit_site&utm_campaign=programs_cta"
          },
          {
            "text": "How to file a VA disability claim — a step-by-step guide",
            "url": "https://esbeincorporated.org/va-claim-guide"
          }
        ]
      },
      {
        "heading": "Transparency",
        "facts": [
          [
            "Organization",
            "ESBE Incorporated"
          ],
          [
            "Federal tax ID",
            "87-1218291"
          ],
          [
            "Federal status",
            "501(c)(3) nonprofit organization"
          ],
          [
            "Program relationship",
            "AIVA Claims is a program of ESBE Incorporated."
          ]
        ],
        "links": [
          {
            "text": "Read the IRS determination letter",
            "url": "https://apps.irs.gov/pub/epostcard/dl/FinalLetter_87-1218291_ESBEINCORPORATED_05012026_v1.0.pdf"
          },
          {
            "text": "Contact us about this page",
            "url": "mailto:help@esbeincorporated.org?subject=ESBE%20Incorporated%20nexus%20letter%20inquiry"
          }
        ]
      }
    ],
    "related": [
      {
        "text": "How to file a VA disability claim — a step-by-step guide",
        "url": "https://esbeincorporated.org/va-claim-guide"
      },
      {
        "text": "ESBE Incorporated home",
        "url": "https://esbeincorporated.org/"
      },
      {
        "text": "AIVA Claims — create your free account",
        "url": "https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&utm_medium=nonprofit_site&utm_campaign=programs_cta"
      }
    ]
  },
  {
    "path": "/privacy",
    "mdPath": "/privacy.md",
    "title": "Privacy Policy | ESBE Incorporated",
    "h1": "Privacy Policy",
    "description": "Privacy policy for esbeincorporated.org and its public read-only MCP server: what is collected (standard request logs, Google Analytics), what is not (accounts, payment data), and who processes it.",
    "aiSummary": "Privacy policy for esbeincorporated.org and its public read-only MCP server: what is collected (standard request logs, Google Analytics), what is not (accounts, payment data), and who processes it.",
    "lastUpdated": "2026-12-25",
    "sections": [
      {
        "heading": "What this site is",
        "paragraphs": [
          "esbeincorporated.org is the website of ESBE Incorporated, a 501(c)(3) nonprofit organization (EIN 87-1218291). It publishes information about the organization, its programs - including AIVA Claims, its charitable program for veterans - its community work, and how to donate.",
          "The site also runs a public, read-only Model Context Protocol (MCP) server at /mcp that re-publishes the same public content to AI assistants."
        ]
      },
      {
        "heading": "Information collected",
        "paragraphs": [
          "This site has no user accounts and no sign-up forms. Donations are made on Every.org, not on this site, and AIVA Claims accounts are created on aivaclaims.com under that site's own privacy policy.",
          "Like every website, this site receives standard technical request data - IP address, browser user agent, the page or tool requested, and a timestamp - in server logs operated by Cloudflare, the hosting and security provider. Those logs are used for security, rate limiting, and operations.",
          "This site uses Google Analytics and Google advertising measurement tags, which may set cookies and collect usage data as described in Google's privacy policy. This data is used in aggregate to understand traffic and measure outreach. When you select an AIVA Claims sign-up link or a donation link, these tags report that selection to Google so we can count whether our ads and outreach lead to those actions (conversion measurement). We have turned off ad personalization signals in these tags and do not use them for remarketing. ESBE Incorporated does not sell personal information and does not share it with data brokers."
        ]
      },
      {
        "heading": "The MCP server",
        "paragraphs": [
          "The MCP server at /mcp requires no authentication and every tool is read-only: tools return only content already published on this site or in the server's discovery document. Tool requests are logged with the same technical data as page requests, for rate limiting and abuse prevention.",
          "Do not send personal or sensitive information in tool arguments. The tools neither need it nor use it."
        ]
      },
      {
        "heading": "Who processes data",
        "paragraphs": [
          "Cloudflare provides hosting, DNS, and security. Google provides analytics and advertising measurement. Every.org processes donations under its own privacy policy. Each provider's handling of data is governed by its own policy."
        ]
      },
      {
        "heading": "Contact and changes",
        "paragraphs": [
          "Questions about this policy: help@esbeincorporated.org or (802) 715-3723. If this policy changes, the updated version will be posted at this URL with a new Last updated date."
        ]
      }
    ],
    "related": [
      {
        "text": "ESBE Incorporated home",
        "url": "https://esbeincorporated.org/"
      },
      {
        "text": "Donate to ESBE Incorporated",
        "url": "https://esbeincorporated.org/donate"
      }
    ]
  },
  {
    "path": "/terms",
    "mdPath": "/terms.md",
    "title": "Terms of Use | ESBE Incorporated",
    "h1": "Terms of Use",
    "description": "Terms of use for esbeincorporated.org and its public read-only MCP server: content as-is and no professional advice, donations via Every.org, MCP acceptable use, liability, California law.",
    "aiSummary": "Terms of use for esbeincorporated.org and its public read-only MCP server: content as-is and no professional advice, donations via Every.org, MCP acceptable use, liability, California law.",
    "lastUpdated": "2026-10-30",
    "sections": [
      {
        "heading": "Acceptance",
        "paragraphs": [
          "By using esbeincorporated.org - including its MCP server at /mcp - you agree to these terms. If you do not agree, do not use the site or the server."
        ]
      },
      {
        "heading": "Content and no professional advice",
        "paragraphs": [
          "Content on this site is provided for general information and is provided as is, without warranties of any kind. It is not legal, tax, medical, or benefits advice, and it is not a substitute for advice from a qualified professional about your own situation.",
          "ESBE Incorporated is a 501(c)(3) nonprofit organization, EIN 87-1218291. AIVA Claims is a charitable program of ESBE Incorporated. ESBE Incorporated is not affiliated with the U.S. Department of Veterans Affairs, and nothing on this site or in the MCP server's responses implies endorsement by the VA or any government agency."
        ]
      },
      {
        "heading": "Donations",
        "paragraphs": [
          "Donations are processed by Every.org under its own terms. Whether a gift is tax-deductible, and to what extent, depends on your own circumstances; consult your tax advisor. Donation links on this site go to Every.org; ESBE Incorporated does not collect or store payment card information."
        ]
      },
      {
        "heading": "MCP server use",
        "paragraphs": [
          "The MCP server is a public, read-only interface to content already published on this site. You may call its tools within its published rate limits. You may not use it to attempt to access non-public data, disrupt the service, bypass rate limits or security controls, or misrepresent the identity of the server, ESBE Incorporated, or AIVA Claims.",
          "An AI assistant's interpretation, summary, or use of the server's content is the responsibility of that assistant's provider and its user, not of ESBE Incorporated."
        ]
      },
      {
        "heading": "Third-party links and liability",
        "paragraphs": [
          "This site links to third-party websites and services; their content and terms are their own, and no endorsement is implied. To the maximum extent permitted by law, ESBE Incorporated is not liable for damages arising from use of this site or its MCP server, including reliance on its content. These terms are governed by the laws of the State of California."
        ]
      },
      {
        "heading": "Changes and contact",
        "paragraphs": [
          "If these terms change, the updated version will be posted at this URL with a new Last updated date. Questions: help@esbeincorporated.org or (802) 715-3723."
        ]
      }
    ],
    "related": [
      {
        "text": "ESBE Incorporated home",
        "url": "https://esbeincorporated.org/"
      },
      {
        "text": "Donate to ESBE Incorporated",
        "url": "https://esbeincorporated.org/donate"
      }
    ]
  },
  {
    "path": "/about",
    "mdPath": "/about.md",
    "title": "About | ESBE Incorporated",
    "h1": "A San Francisco nonprofit built around clarity",
    "description": "About ESBE Incorporated, a 501(c)(3) nonprofit organization based in San Francisco, California: who we are, what we do, and the organization details behind esbeincorporated.org.",
    "aiSummary": "About ESBE Incorporated, a 501(c)(3) nonprofit organization based in San Francisco, California: who we are, what we do, and the organization details behind esbeincorporated.org.",
    "lastUpdated": "2026-11-23",
    "sections": [
      {
        "heading": "Who we are",
        "paragraphs": [
          "ESBE Incorporated is a 501(c)(3) nonprofit organization based in San Francisco, California. It builds practical tools and clear information for veterans and people navigating government-facing services.",
          "The organization was founded by Barklee Sanders, who leads it as chief executive. ESBE Incorporated is independent and does not speak for or act on behalf of any government agency."
        ]
      },
      {
        "heading": "Organization details",
        "facts": [
          [
            "Organization",
            "ESBE Incorporated"
          ],
          [
            "Federal status",
            "501(c)(3) nonprofit organization"
          ],
          [
            "Federal tax exemption effective",
            "May 1, 2026"
          ],
          [
            "California corporation number",
            "C4752548"
          ],
          [
            "Registered address",
            "1070 Bridgeview Way, Apt 1010, San Francisco, CA 94158"
          ],
          [
            "Chief executive",
            "Barklee Sanders"
          ],
          [
            "Government relationship",
            "Independent nonprofit; not a government agency."
          ]
        ],
        "links": [
          {
            "text": "Read the IRS determination letter",
            "url": "https://apps.irs.gov/pub/epostcard/dl/FinalLetter_87-1218291_ESBEINCORPORATED_05012026_v1.0.pdf"
          },
          {
            "text": "Search the IRS Tax Exempt Organization Search",
            "url": "https://apps.irs.gov/app/eos/"
          }
        ]
      },
      {
        "heading": "What we do",
        "paragraphs": [
          "Our work has two parts: AIVA Claims, free donor-funded help that helps veterans prepare VA disability claims they file themselves; and public-interest services — accessible technology and plain-language information that help people understand and use government-facing services."
        ],
        "links": [
          {
            "text": "Programs and services",
            "url": "https://esbeincorporated.org/programs"
          },
          {
            "text": "How to file a VA disability claim — a step-by-step guide",
            "url": "https://esbeincorporated.org/va-claim-guide"
          },
          {
            "text": "Community — Treasure Island community work",
            "url": "https://esbeincorporated.org/community"
          }
        ]
      },
      {
        "heading": "Transparency",
        "paragraphs": [
          "ESBE Incorporated publishes its organization details, its IRS determination letter, and its program relationships on this site so anyone can verify who operates esbeincorporated.org and aivaclaims.com.",
          "ESBE Incorporated is a 501(c)(3) nonprofit organization, EIN 87-1218291. AIVA Claims is a charitable program of ESBE Incorporated. ESBE Tech is a separate for-profit technology company. ESBE Incorporated is not affiliated with or endorsed by the U.S. Department of Veterans Affairs."
        ],
        "links": [
          {
            "text": "Request governance or filing information",
            "url": "mailto:help@esbeincorporated.org?subject=ESBE%20Incorporated%20transparency%20request"
          }
        ]
      }
    ],
    "related": [
      {
        "text": "Programs and services",
        "url": "https://esbeincorporated.org/programs"
      },
      {
        "text": "Contact ESBE Incorporated",
        "url": "https://esbeincorporated.org/contact"
      },
      {
        "text": "Donate to ESBE Incorporated",
        "url": "https://esbeincorporated.org/donate"
      }
    ]
  },
  {
    "path": "/programs",
    "mdPath": "/programs.md",
    "title": "Programs & Services | ESBE Incorporated",
    "h1": "Programs that help people move forward",
    "description": "ESBE Incorporated's programs and services: AIVA Claims, free donor-funded help preparing VA disability claims; public-interest services; and independent civic projects.",
    "aiSummary": "ESBE Incorporated's programs and services: AIVA Claims, free donor-funded help preparing VA disability claims; public-interest services; and independent civic projects.",
    "lastUpdated": "2026-11-23",
    "sections": [
      {
        "heading": "AIVA Claims (veteran support)",
        "paragraphs": [
          "AIVA Claims is ESBE Incorporated's veteran support program. It helps veterans understand and prepare VA disability claims at no cost to them; the work is funded by donations.",
          "AIVA Claims helps a veteran organize records, understand the claims process, and prepare claim materials. Veterans review, edit, and file everything themselves with the U.S. Department of Veterans Affairs — AIVA Claims does not file claims with the VA, and ESBE Incorporated is not affiliated with the VA."
        ],
        "bullets": [
          "Create your free account",
          "Upload your records",
          "Review your draft claim package",
          "File it yourself with the VA"
        ],
        "links": [
          {
            "text": "AIVA Claims — create your free account",
            "url": "https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&utm_medium=nonprofit_site&utm_campaign=programs_cta"
          },
          {
            "text": "How to file a VA disability claim — a step-by-step guide",
            "url": "https://esbeincorporated.org/va-claim-guide"
          },
          {
            "text": "Nexus letters — what they are and when a claim needs one",
            "url": "https://esbeincorporated.org/nexus-letter"
          }
        ]
      },
      {
        "heading": "Public-interest services",
        "paragraphs": [
          "Accessible technology and plain-language information that help people understand and use government-facing services.",
          "This work includes the public guides published on this site and the civic projects below."
        ]
      },
      {
        "heading": "Selected civic projects",
        "paragraphs": [
          "These independent public projects make government-facing information and reporting paths more understandable. They do not represent or act for a government agency."
        ],
        "links": [
          {
            "text": "Hospital Ledger",
            "url": "https://hospitalledger.com"
          },
          {
            "text": "San Francisco Permit Navigator",
            "url": "https://sf-permit-navigator.barkleesanders.workers.dev/"
          },
          {
            "text": "ImproveBayArea",
            "url": "https://improvebayarea.com"
          },
          {
            "text": "National Park Service Report",
            "url": "https://improvebayarea.com/nps-report"
          },
          {
            "text": "San Francisco Income Verify",
            "url": "https://sf-income-verify.barkleesanders.workers.dev/"
          },
          {
            "text": "Treasure Island Power",
            "url": "https://treasureislandsfpoweroutages.com"
          }
        ]
      },
      {
        "heading": "Community work",
        "paragraphs": [
          "ESBE Incorporated supports public documentation and accountability work for Treasure Island residents, including the Treasure Island Power outage tracker."
        ],
        "links": [
          {
            "text": "Community — Treasure Island community work",
            "url": "https://esbeincorporated.org/community"
          }
        ]
      },
      {
        "heading": "Transparency",
        "facts": [
          [
            "Organization",
            "ESBE Incorporated"
          ],
          [
            "Federal status",
            "501(c)(3) nonprofit organization"
          ],
          [
            "Registered address",
            "1070 Bridgeview Way, Apt 1010, San Francisco, CA 94158"
          ],
          [
            "Program relationship",
            "AIVA Claims is a program of ESBE Incorporated."
          ]
        ],
        "links": [
          {
            "text": "Read the IRS determination letter",
            "url": "https://apps.irs.gov/pub/epostcard/dl/FinalLetter_87-1218291_ESBEINCORPORATED_05012026_v1.0.pdf"
          }
        ]
      }
    ],
    "related": [
      {
        "text": "About ESBE Incorporated",
        "url": "https://esbeincorporated.org/about"
      },
      {
        "text": "Contact ESBE Incorporated",
        "url": "https://esbeincorporated.org/contact"
      },
      {
        "text": "Donate to ESBE Incorporated",
        "url": "https://esbeincorporated.org/donate"
      }
    ]
  },
  {
    "path": "/contact",
    "mdPath": "/contact.md",
    "title": "Contact | ESBE Incorporated",
    "h1": "Contact ESBE Incorporated",
    "description": "Contact ESBE Incorporated: email, phone, and the registered mailing address for public inquiries, governance requests, and nonprofit correspondence.",
    "aiSummary": "Contact ESBE Incorporated: email, phone, and the registered mailing address for public inquiries, governance requests, and nonprofit correspondence.",
    "lastUpdated": "2026-11-23",
    "sections": [
      {
        "heading": "How to reach us",
        "paragraphs": [
          "For public inquiries, governance requests, and nonprofit correspondence, reach us by email or phone.",
          "Email: help@esbeincorporated.org · Phone: (802) 715-3723",
          "Mailing and registered address: ESBE Incorporated, 1070 Bridgeview Way, Apt 1010, San Francisco, CA 94158."
        ],
        "links": [
          {
            "text": "Email ESBE Incorporated",
            "url": "mailto:help@esbeincorporated.org"
          },
          {
            "text": "Request governance or filing information",
            "url": "mailto:help@esbeincorporated.org?subject=ESBE%20Incorporated%20transparency%20request"
          }
        ]
      },
      {
        "heading": "AIVA Claims support",
        "paragraphs": [
          "AIVA Claims is a program of ESBE Incorporated. For help with an AIVA Claims account or with a claim you are preparing, start at AIVA Claims."
        ],
        "links": [
          {
            "text": "AIVA Claims",
            "url": "https://aivaclaims.com"
          },
          {
            "text": "AIVA Claims — create your free account",
            "url": "https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&utm_medium=nonprofit_site&utm_campaign=programs_cta"
          }
        ]
      },
      {
        "heading": "Organization details",
        "facts": [
          [
            "Organization",
            "ESBE Incorporated"
          ],
          [
            "Federal status",
            "501(c)(3) nonprofit organization"
          ],
          [
            "Registered address",
            "1070 Bridgeview Way, Apt 1010, San Francisco, CA 94158"
          ]
        ],
        "links": [
          {
            "text": "Read the IRS determination letter",
            "url": "https://apps.irs.gov/pub/epostcard/dl/FinalLetter_87-1218291_ESBEINCORPORATED_05012026_v1.0.pdf"
          }
        ]
      }
    ],
    "related": [
      {
        "text": "About ESBE Incorporated",
        "url": "https://esbeincorporated.org/about"
      },
      {
        "text": "Programs and services",
        "url": "https://esbeincorporated.org/programs"
      },
      {
        "text": "Donate to ESBE Incorporated",
        "url": "https://esbeincorporated.org/donate"
      }
    ]
  },
  {
    "path": "/va-guides",
    "title": "VA Disability Rating Guides and Calculator | ESBE",
    "h1": "VA disability rating guides",
    "description": "Plain-language, source-cited guides to VA disability ratings: combined-rating calculator, condition criteria, TDIU, the PACT Act and DBQs, from a 501(c)(3) nonprofit.",
    "crumb": "Guides",
    "eyebrow": "VETERAN SUPPORT • GUIDES",
    "sections": [
      {
        "id": "tools",
        "eyebrow": "START HERE",
        "heading": "Calculator and claim basics.",
        "links": [
          {
            "text": "VA disability calculator: combined rating and 2027 pay",
            "url": "https://esbeincorporated.org/va-disability-calculator"
          },
          {
            "text": "How to file a VA disability claim, step by step",
            "url": "https://esbeincorporated.org/va-claim-guide"
          },
          {
            "text": "Nexus letters",
            "url": "https://esbeincorporated.org/nexus-letter"
          }
        ]
      },
      {
        "id": "conditions",
        "eyebrow": "CONDITIONS",
        "heading": "Rating criteria by condition.",
        "links": [
          {
            "text": "Sleep apnea VA rating, including CPAP",
            "url": "https://esbeincorporated.org/conditions/sleep-apnea"
          },
          {
            "text": "Tinnitus and hearing loss VA ratings",
            "url": "https://esbeincorporated.org/conditions/tinnitus"
          },
          {
            "text": "Migraine VA rating",
            "url": "https://esbeincorporated.org/conditions/migraines"
          },
          {
            "text": "PTSD VA rating criteria",
            "url": "https://esbeincorporated.org/conditions/ptsd"
          },
          {
            "text": "GERD VA rating",
            "url": "https://esbeincorporated.org/conditions/gerd"
          },
          {
            "text": "Hypertension VA rating",
            "url": "https://esbeincorporated.org/conditions/hypertension"
          },
          {
            "text": "Irritable bowel syndrome (IBS) VA rating",
            "url": "https://esbeincorporated.org/conditions/ibs"
          },
          {
            "text": "Sinusitis and rhinitis VA ratings",
            "url": "https://esbeincorporated.org/conditions/sinusitis"
          }
        ]
      },
      {
        "id": "topics",
        "eyebrow": "TOPICS",
        "heading": "Unemployability, exposure and evidence.",
        "links": [
          {
            "text": "TDIU: VA Individual Unemployability",
            "url": "https://esbeincorporated.org/tdiu"
          },
          {
            "text": "PACT Act: presumptive conditions and locations",
            "url": "https://esbeincorporated.org/pact-act"
          },
          {
            "text": "Disability Benefits Questionnaires (DBQs)",
            "url": "https://esbeincorporated.org/dbq-guide"
          }
        ]
      }
    ],
    "mdPath": "/va-guides.md",
    "aiSummary": "Plain-language, source-cited guides to VA disability ratings: combined-rating calculator, condition criteria, TDIU, the PACT Act and DBQs, from a 501(c)(3) nonprofit.",
    "lastUpdated": "2026-12-26",
    "related": [
      {
        "text": "VA disability calculator",
        "url": "https://esbeincorporated.org/va-disability-calculator"
      },
      {
        "text": "How to file a VA disability claim",
        "url": "https://esbeincorporated.org/va-claim-guide"
      },
      {
        "text": "AIVA Claims — create your free account",
        "url": "https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&utm_medium=nonprofit_site&utm_campaign=guide_cta"
      }
    ]
  },
  {
    "path": "/va-disability-calculator",
    "title": "VA Disability Calculator 2027: Combined Rating and Pay | ESBE",
    "h1": "VA disability calculator: combined rating and 2027 pay",
    "description": "Unofficial VA disability calculator. Combine your ratings the way 38 CFR 4.25 and 4.26 do, including the bilateral factor, and see the 2027 monthly rate. Nothing you enter is sent anywhere.",
    "crumb": "VA disability calculator",
    "eyebrow": "UNOFFICIAL CALCULATOR • RATES EFFECTIVE DECEMBER 1, 2026",
    "calculator": true,
    "sections": [
      {
        "id": "calculator",
        "eyebrow": "CALCULATOR",
        "heading": "Combine your ratings.",
        "paragraphs": [
          "Enter each rating separately. If a rating is for an arm or a leg, say which side so the bilateral factor can be applied. The calculation runs in your browser; your entries are not sent to us or stored."
        ],
        "widget": true,
        "links": [
          {
            "text": "38 CFR 4.25 — combined ratings table (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-4.25"
          },
          {
            "text": "38 CFR 4.26 — bilateral factor (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-4.26"
          }
        ]
      },
      {
        "id": "how-va-math-works",
        "eyebrow": "VA MATH",
        "heading": "Why 50 and 30 make 70, not 80.",
        "paragraphs": [
          "Each rating applies to what is left after the ratings before it. Ratings are ordered from highest to lowest. A 50 percent rating leaves 50 percent; 30 percent of that is 15, so the combined value is 65.",
          "With more ratings, the whole-number combined value is combined with the next rating. Only the final value is rounded to the nearest 10, with fives going up. So 65 becomes 70 percent. If a third rating of 10 percent is added, 65 and 10 give 69, which also rounds to 70.",
          "Bilateral factor: when compensable disabilities affect both arms or both legs (or paired skeletal muscles), those are combined first and 10 percent of that value is added, not combined, before continuing. Two 10 percent knee ratings combine to 19, plus 1.9, which the regulation's own example carries forward as 21. If leaving a limb out of the factor would give a higher result, the rule requires the more favorable calculation.",
          "Limits of this tool: it does not handle paired skeletal muscles that are not entered as arms or legs, special monthly compensation, amputation-rule caps, pyramiding, individual unemployability or temporary ratings."
        ],
        "links": [
          {
            "text": "VA.gov: about disability ratings",
            "url": "https://www.va.gov/disability/about-disability-ratings/"
          },
          {
            "text": "38 CFR 4.25 — combined ratings table (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-4.25"
          },
          {
            "text": "38 CFR 4.26 — bilateral factor (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-4.26"
          }
        ]
      },
      {
        "id": "rates",
        "eyebrow": "2027 RATES",
        "heading": "Monthly compensation rates.",
        "paragraphs": [
          "Effective December 1, 2026. 10 percent: $186.92. 20 percent: $369.50. Dependents add nothing at those two levels."
        ],
        "table": {
          "caption": "No children, 30% to 60%",
          "head": [
            "Dependents",
            "30%",
            "40%",
            "50%",
            "60%"
          ],
          "rows": [
            [
              "Veteran alone",
              "$572.36",
              "$824.49",
              "$1,173.68",
              "$1,486.68"
            ],
            [
              "With spouse",
              "$640.36",
              "$915.49",
              "$1,286.68",
              "$1,622.68"
            ],
            [
              "With spouse and 1 parent",
              "$694.36",
              "$988.49",
              "$1,377.68",
              "$1,731.68"
            ],
            [
              "With spouse and 2 parents",
              "$748.36",
              "$1,061.49",
              "$1,468.68",
              "$1,840.68"
            ],
            [
              "With 1 parent",
              "$626.36",
              "$897.49",
              "$1,264.68",
              "$1,595.68"
            ],
            [
              "With 2 parents",
              "$680.36",
              "$970.49",
              "$1,355.68",
              "$1,704.68"
            ]
          ]
        },
        "moreTables": [
          {
            "caption": "No children, 70% to 100%",
            "head": [
              "Dependents",
              "70%",
              "80%",
              "90%",
              "100%"
            ],
            "rows": [
              [
                "Veteran alone",
                "$1,873.55",
                "$2,177.83",
                "$2,447.34",
                "$4,080.37"
              ],
              [
                "With spouse",
                "$2,032.55",
                "$2,359.83",
                "$2,651.34",
                "$4,307.87"
              ],
              [
                "With spouse and 1 parent",
                "$2,159.55",
                "$2,505.83",
                "$2,815.34",
                "$4,490.45"
              ],
              [
                "With spouse and 2 parents",
                "$2,286.55",
                "$2,651.83",
                "$2,979.34",
                "$4,673.03"
              ],
              [
                "With 1 parent",
                "$2,000.55",
                "$2,323.83",
                "$2,611.34",
                "$4,262.95"
              ],
              [
                "With 2 parents",
                "$2,127.55",
                "$2,469.83",
                "$2,775.34",
                "$4,445.53"
              ]
            ]
          },
          {
            "caption": "With one child, 30% to 60%",
            "head": [
              "Dependents",
              "30%",
              "40%",
              "50%",
              "60%"
            ],
            "rows": [
              [
                "Veteran alone",
                "$617.36",
                "$884.49",
                "$1,249.68",
                "$1,577.68"
              ],
              [
                "With spouse",
                "$690.36",
                "$981.49",
                "$1,370.68",
                "$1,722.68"
              ],
              [
                "With spouse and 1 parent",
                "$744.36",
                "$1,054.49",
                "$1,461.68",
                "$1,831.68"
              ],
              [
                "With spouse and 2 parents",
                "$798.36",
                "$1,127.49",
                "$1,552.68",
                "$1,940.68"
              ],
              [
                "With 1 parent",
                "$671.36",
                "$957.49",
                "$1,340.68",
                "$1,686.68"
              ],
              [
                "With 2 parents",
                "$725.36",
                "$1,030.49",
                "$1,431.68",
                "$1,795.68"
              ]
            ]
          },
          {
            "caption": "With one child, 70% to 100%",
            "head": [
              "Dependents",
              "70%",
              "80%",
              "90%",
              "100%"
            ],
            "rows": [
              [
                "Veteran alone",
                "$1,979.55",
                "$2,298.83",
                "$2,583.34",
                "$4,232.51"
              ],
              [
                "With spouse",
                "$2,148.55",
                "$2,492.83",
                "$2,801.34",
                "$4,474.47"
              ],
              [
                "With spouse and 1 parent",
                "$2,275.55",
                "$2,638.83",
                "$2,965.34",
                "$4,657.05"
              ],
              [
                "With spouse and 2 parents",
                "$2,402.55",
                "$2,784.83",
                "$3,129.34",
                "$4,839.63"
              ],
              [
                "With 1 parent",
                "$2,106.55",
                "$2,444.83",
                "$2,747.34",
                "$4,415.09"
              ],
              [
                "With 2 parents",
                "$2,233.55",
                "$2,590.83",
                "$2,911.34",
                "$4,597.67"
              ]
            ]
          },
          {
            "caption": "Added monthly amounts, from December 1, 2026",
            "head": [
              "Added for",
              "30%",
              "40%",
              "50%",
              "60%",
              "70%",
              "80%",
              "90%",
              "100%"
            ],
            "rows": [
              [
                "Each additional child under 18",
                "$33.00",
                "$45.00",
                "$56.00",
                "$67.00",
                "$79.00",
                "$90.00",
                "$101.00",
                "$113.04"
              ],
              [
                "Each additional child over 18 in a qualifying school program",
                "$109.00",
                "$146.00",
                "$182.00",
                "$219.00",
                "$255.00",
                "$292.00",
                "$328.00",
                "$365.14"
              ],
              [
                "Spouse receiving Aid and Attendance",
                "$62.00",
                "$83.00",
                "$105.00",
                "$125.00",
                "$146.00",
                "$166.00",
                "$188.00",
                "$208.66"
              ]
            ]
          }
        ],
        "after": [
          "Figures read from VA.gov on December 26, 2026. VA.gov is the authority; if it differs from this page, VA.gov is right."
        ],
        "links": [
          {
            "text": "VA.gov: current compensation rates",
            "url": "https://www.va.gov/disability/compensation-rates/veteran-rates/"
          }
        ]
      },
      {
        "id": "next",
        "eyebrow": "NEXT",
        "heading": "If a rating does not match your condition.",
        "paragraphs": [
          "Read the criteria for the condition, compare them with your medical records, and decide what to do. You can ask for an increase when a service-connected condition has gotten worse, or use a decision review if you disagree with a decision. Asking for an increase means VA looks at the condition again."
        ],
        "links": [
          {
            "text": "Condition rating guides",
            "url": "https://esbeincorporated.org/va-guides"
          },
          {
            "text": "VA.gov: decision reviews",
            "url": "https://www.va.gov/decision-reviews/"
          },
          {
            "text": "TDIU: unemployability",
            "url": "https://esbeincorporated.org/tdiu"
          }
        ]
      }
    ],
    "mdPath": "/va-disability-calculator.md",
    "aiSummary": "Unofficial VA disability calculator. Combine your ratings the way 38 CFR 4.25 and 4.26 do, including the bilateral factor, and see the 2027 monthly rate. Nothing you enter is sent anywhere.",
    "lastUpdated": "2026-12-26",
    "related": [
      {
        "text": "All VA rating guides",
        "url": "https://esbeincorporated.org/va-guides"
      },
      {
        "text": "How to file a VA disability claim",
        "url": "https://esbeincorporated.org/va-claim-guide"
      },
      {
        "text": "AIVA Claims — create your free account",
        "url": "https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&utm_medium=nonprofit_site&utm_campaign=guide_cta"
      }
    ]
  },
  {
    "path": "/conditions/sleep-apnea",
    "title": "Sleep Apnea VA Rating (0, 30, 50, 100%) and CPAP | ESBE",
    "h1": "Sleep apnea VA rating, including CPAP",
    "description": "The VA rating criteria for sleep apnea (diagnostic code 6847): 0, 30, 50 and 100 percent, where CPAP fits, the 2027 monthly rates, and the records that speak to each level.",
    "crumb": "Sleep apnea",
    "eyebrow": "CONDITION GUIDE",
    "sections": [
      {
        "id": "rating-criteria",
        "eyebrow": "RATING CRITERIA",
        "heading": "Diagnostic code 6847.",
        "paragraphs": [
          "VA rates obstructive, central and mixed sleep apnea under one diagnostic code. The 50 percent level is the one written around a breathing assistance device such as a CPAP machine: the wording is that the condition requires its use."
        ],
        "table": {
          "caption": "38 CFR 4.97, diagnostic code 6847",
          "head": [
            "Rating",
            "Criteria, quoted from the rating schedule",
            "Monthly, veteran alone (from December 1, 2026)"
          ],
          "rows": [
            [
              "100%",
              "Chronic respiratory failure with carbon dioxide retention or cor pulmonale, or; requires tracheostomy",
              "$4,080.37"
            ],
            [
              "50%",
              "Requires use of breathing assistance device such as continuous airway pressure (CPAP) machine",
              "$1,173.68"
            ],
            [
              "30%",
              "Persistent day-time hypersomnolence",
              "$572.36"
            ],
            [
              "0%",
              "Asymptomatic but with documented sleep disorder breathing",
              "$0.00"
            ]
          ]
        },
        "links": [
          {
            "text": "38 CFR 4.97 — respiratory system ratings (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-4.97"
          }
        ],
        "after": [
          "Source text as shown by eCFR on December 22, 2026. Rules change; check the linked section for the current wording. VA assigns the rating, and no page can tell you what yours will be."
        ]
      },
      {
        "id": "payment",
        "eyebrow": "PAYMENT",
        "heading": "What the percentages pay.",
        "paragraphs": [
          "The dollar column is the published rate if that rating were your only one and you had no dependents. Several ratings are combined, not added, so one condition rarely adds its full table amount on top of another."
        ],
        "links": [
          {
            "text": "Combine your ratings with the calculator",
            "url": "https://esbeincorporated.org/va-disability-calculator"
          },
          {
            "text": "VA.gov: current compensation rates",
            "url": "https://www.va.gov/disability/compensation-rates/veteran-rates/"
          }
        ]
      },
      {
        "id": "service-connection",
        "eyebrow": "SERVICE CONNECTION",
        "heading": "A rating comes after service connection.",
        "paragraphs": [
          "VA rates a condition only once it is service connected. For a direct claim VA generally looks for a current condition, an event, injury or illness during service, and a link between the two. A condition can also be service connected as secondary: caused by, or made worse beyond its natural progress by, a condition that is already service connected. For aggravation, VA needs medical evidence of the baseline severity.",
          "Sleep apnea is not on VA's published list of burn pit and toxic exposure presumptive conditions (read December 26, 2026), so a claim generally needs direct or secondary service connection."
        ],
        "links": [
          {
            "text": "38 CFR 3.303 — principles of service connection (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.303"
          },
          {
            "text": "38 CFR 3.310 — secondary service connection (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.310"
          },
          {
            "text": "VA.gov: evidence needed for your claim",
            "url": "https://www.va.gov/disability/how-to-file-claim/evidence-needed/"
          },
          {
            "text": "When a claim needs a nexus letter",
            "url": "https://esbeincorporated.org/nexus-letter"
          }
        ]
      },
      {
        "id": "evidence",
        "eyebrow": "EVIDENCE",
        "heading": "Records that speak to the criteria.",
        "paragraphs": [
          "VA decides on the evidence in your file. Useful records usually include:"
        ],
        "bullets": [
          "A current diagnosis and your treatment records",
          "Service treatment records and your DD214 or other separation documents",
          "A sleep study report documenting the sleep disorder breathing",
          "The prescription or order for CPAP or another device, and why it was needed",
          "Notes about daytime sleepiness and how it affects work and driving",
          "Lay statements from you or people who know the condition (VA Form 21-10210)"
        ],
        "links": [
          {
            "text": "VA.gov: evidence needed",
            "url": "https://www.va.gov/disability/how-to-file-claim/evidence-needed/"
          },
          {
            "text": "Which DBQ applies: Sleep Apnea",
            "url": "https://esbeincorporated.org/dbq-guide"
          }
        ]
      }
    ],
    "mdPath": "/conditions/sleep-apnea.md",
    "aiSummary": "The VA rating criteria for sleep apnea (diagnostic code 6847): 0, 30, 50 and 100 percent, where CPAP fits, the 2027 monthly rates, and the records that speak to each level.",
    "lastUpdated": "2026-12-26",
    "related": [
      {
        "text": "VA disability calculator",
        "url": "https://esbeincorporated.org/va-disability-calculator"
      },
      {
        "text": "All VA rating guides",
        "url": "https://esbeincorporated.org/va-guides"
      },
      {
        "text": "How to file a VA disability claim",
        "url": "https://esbeincorporated.org/va-claim-guide"
      },
      {
        "text": "AIVA Claims — create your free account",
        "url": "https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&utm_medium=nonprofit_site&utm_campaign=guide_cta"
      }
    ]
  },
  {
    "path": "/conditions/tinnitus",
    "title": "Tinnitus and Hearing Loss VA Rating | ESBE",
    "h1": "Tinnitus and hearing loss VA ratings",
    "description": "How VA rates recurrent tinnitus (10 percent, diagnostic code 6260) and hearing loss (audiology tables in 38 CFR 4.85), with 2027 monthly rates and exam rules.",
    "crumb": "Tinnitus and hearing loss",
    "eyebrow": "CONDITION GUIDE",
    "sections": [
      {
        "id": "rating-criteria",
        "eyebrow": "RATING CRITERIA",
        "heading": "Tinnitus: diagnostic code 6260.",
        "paragraphs": [
          "Recurrent tinnitus has a single schedular level."
        ],
        "table": {
          "caption": "38 CFR 4.87, diagnostic code 6260",
          "head": [
            "Rating",
            "Criteria, quoted from the rating schedule",
            "Monthly, veteran alone (from December 1, 2026)"
          ],
          "rows": [
            [
              "10%",
              "Tinnitus, recurrent",
              "$186.92"
            ]
          ]
        },
        "links": [
          {
            "text": "38 CFR 4.87 — ear ratings (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-4.87"
          }
        ],
        "after": [
          "Note (1): A separate evaluation for tinnitus may be combined with an evaluation under diagnostic codes 6100, 6200, 6204, or other diagnostic code, except when tinnitus supports an evaluation under one of those diagnostic codes.",
          "Note (2): Assign only a single evaluation for recurrent tinnitus, whether the sound is perceived in one ear, both ears, or in the head.",
          "Note (3): Do not evaluate objective tinnitus (in which the sound is audible to other people and has a definable cause that may or may not be pathologic) under this diagnostic code, but evaluate it as part of any underlying condition causing it.",
          "Source text as shown by eCFR on December 22, 2026. Rules change; check the linked section for the current wording. VA assigns the rating, and no page can tell you what yours will be."
        ]
      },
      {
        "id": "payment",
        "eyebrow": "PAYMENT",
        "heading": "What the percentages pay.",
        "paragraphs": [
          "The dollar column is the published rate if that rating were your only one and you had no dependents. Several ratings are combined, not added, so one condition rarely adds its full table amount on top of another."
        ],
        "links": [
          {
            "text": "Combine your ratings with the calculator",
            "url": "https://esbeincorporated.org/va-disability-calculator"
          },
          {
            "text": "VA.gov: current compensation rates",
            "url": "https://www.va.gov/disability/compensation-rates/veteran-rates/"
          }
        ]
      },
      {
        "id": "hearing-loss",
        "eyebrow": "HEARING LOSS",
        "heading": "Hearing loss is measured, then looked up.",
        "paragraphs": [
          "For VA purposes a hearing exam is done by a state-licensed audiologist, without hearing aids, and includes a puretone test and the Maryland CNC speech discrimination test.",
          "The puretone threshold average is the thresholds at 1000, 2000, 3000 and 4000 Hertz added together and divided by four. That average and the speech score give each ear a Roman numeral from I to XI (Table VI, or Table VIa when the speech test is not appropriate), and Table VII turns the two numerals into a percentage. Exceptional patterns have their own rule.",
          "Separately, impaired hearing counts as a disability for VA only when at least one of these is true: a threshold at 500, 1000, 2000, 3000 or 4000 Hertz is 40 decibels or greater; thresholds for at least three of those frequencies are 26 decibels or greater; or the Maryland CNC score is below 94 percent. A service-connected hearing loss can still be rated 0 percent."
        ],
        "links": [
          {
            "text": "38 CFR 4.85 — evaluation of hearing impairment, with Tables VI and VII (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-4.85"
          },
          {
            "text": "38 CFR 4.86 — exceptional patterns (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-4.86"
          },
          {
            "text": "38 CFR 3.385 — when impaired hearing is a disability (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.385"
          }
        ]
      },
      {
        "id": "service-connection",
        "eyebrow": "SERVICE CONNECTION",
        "heading": "A rating comes after service connection.",
        "paragraphs": [
          "VA rates a condition only once it is service connected. For a direct claim VA generally looks for a current condition, an event, injury or illness during service, and a link between the two. A condition can also be service connected as secondary: caused by, or made worse beyond its natural progress by, a condition that is already service connected. For aggravation, VA needs medical evidence of the baseline severity."
        ],
        "links": [
          {
            "text": "38 CFR 3.303 — principles of service connection (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.303"
          },
          {
            "text": "38 CFR 3.310 — secondary service connection (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.310"
          },
          {
            "text": "VA.gov: evidence needed for your claim",
            "url": "https://www.va.gov/disability/how-to-file-claim/evidence-needed/"
          },
          {
            "text": "When a claim needs a nexus letter",
            "url": "https://esbeincorporated.org/nexus-letter"
          }
        ]
      },
      {
        "id": "evidence",
        "eyebrow": "EVIDENCE",
        "heading": "Records that speak to the criteria.",
        "paragraphs": [
          "VA decides on the evidence in your file. Useful records usually include:"
        ],
        "bullets": [
          "A current diagnosis and your treatment records",
          "Service treatment records and your DD214 or other separation documents",
          "Audiology results, including any from entry to and exit from service",
          "Your military duties and noise exposure",
          "When the ringing or hearing difficulty started and how often it happens",
          "Lay statements from you or people who know the condition (VA Form 21-10210)"
        ],
        "links": [
          {
            "text": "VA.gov: evidence needed",
            "url": "https://www.va.gov/disability/how-to-file-claim/evidence-needed/"
          },
          {
            "text": "Which DBQ applies: Hearing Loss and Tinnitus is not a public-use DBQ",
            "url": "https://esbeincorporated.org/dbq-guide"
          }
        ]
      }
    ],
    "mdPath": "/conditions/tinnitus.md",
    "aiSummary": "How VA rates recurrent tinnitus (10 percent, diagnostic code 6260) and hearing loss (audiology tables in 38 CFR 4.85), with 2027 monthly rates and exam rules.",
    "lastUpdated": "2026-12-26",
    "related": [
      {
        "text": "VA disability calculator",
        "url": "https://esbeincorporated.org/va-disability-calculator"
      },
      {
        "text": "All VA rating guides",
        "url": "https://esbeincorporated.org/va-guides"
      },
      {
        "text": "How to file a VA disability claim",
        "url": "https://esbeincorporated.org/va-claim-guide"
      },
      {
        "text": "AIVA Claims — create your free account",
        "url": "https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&utm_medium=nonprofit_site&utm_campaign=guide_cta"
      }
    ]
  },
  {
    "path": "/conditions/migraines",
    "title": "Migraine VA Rating (0, 10, 30, 50%) | ESBE",
    "h1": "Migraine VA rating",
    "description": "The VA rating criteria for migraine (diagnostic code 8100): 0, 10, 30 and 50 percent, what frequency has to do with it, 2027 monthly rates and useful records.",
    "crumb": "Migraine",
    "eyebrow": "CONDITION GUIDE",
    "sections": [
      {
        "id": "rating-criteria",
        "eyebrow": "RATING CRITERIA",
        "heading": "Diagnostic code 8100.",
        "paragraphs": [
          "The migraine criteria turn on how often prostrating attacks happen and, at 50 percent, on their economic effect. The diagnostic code does not itself define the word prostrating."
        ],
        "table": {
          "caption": "38 CFR 4.124a, diagnostic code 8100",
          "head": [
            "Rating",
            "Criteria, quoted from the rating schedule",
            "Monthly, veteran alone (from December 1, 2026)"
          ],
          "rows": [
            [
              "50%",
              "With very frequent completely prostrating and prolonged attacks productive of severe economic inadaptability",
              "$1,173.68"
            ],
            [
              "30%",
              "With characteristic prostrating attacks occurring on an average once a month over last several months",
              "$572.36"
            ],
            [
              "10%",
              "With characteristic prostrating attacks averaging one in 2 months over last several months",
              "$186.92"
            ],
            [
              "0%",
              "With less frequent attacks",
              "$0.00"
            ]
          ]
        },
        "links": [
          {
            "text": "38 CFR 4.124a — neurological ratings (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-4.124a"
          }
        ],
        "after": [
          "Source text as shown by eCFR on December 22, 2026. Rules change; check the linked section for the current wording. VA assigns the rating, and no page can tell you what yours will be."
        ]
      },
      {
        "id": "payment",
        "eyebrow": "PAYMENT",
        "heading": "What the percentages pay.",
        "paragraphs": [
          "The dollar column is the published rate if that rating were your only one and you had no dependents. Several ratings are combined, not added, so one condition rarely adds its full table amount on top of another."
        ],
        "links": [
          {
            "text": "Combine your ratings with the calculator",
            "url": "https://esbeincorporated.org/va-disability-calculator"
          },
          {
            "text": "VA.gov: current compensation rates",
            "url": "https://www.va.gov/disability/compensation-rates/veteran-rates/"
          }
        ]
      },
      {
        "id": "service-connection",
        "eyebrow": "SERVICE CONNECTION",
        "heading": "A rating comes after service connection.",
        "paragraphs": [
          "VA rates a condition only once it is service connected. For a direct claim VA generally looks for a current condition, an event, injury or illness during service, and a link between the two. A condition can also be service connected as secondary: caused by, or made worse beyond its natural progress by, a condition that is already service connected. For aggravation, VA needs medical evidence of the baseline severity."
        ],
        "links": [
          {
            "text": "38 CFR 3.303 — principles of service connection (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.303"
          },
          {
            "text": "38 CFR 3.310 — secondary service connection (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.310"
          },
          {
            "text": "VA.gov: evidence needed for your claim",
            "url": "https://www.va.gov/disability/how-to-file-claim/evidence-needed/"
          },
          {
            "text": "When a claim needs a nexus letter",
            "url": "https://esbeincorporated.org/nexus-letter"
          }
        ]
      },
      {
        "id": "evidence",
        "eyebrow": "EVIDENCE",
        "heading": "Records that speak to the criteria.",
        "paragraphs": [
          "VA decides on the evidence in your file. Useful records usually include:"
        ],
        "bullets": [
          "A current diagnosis and your treatment records",
          "Service treatment records and your DD214 or other separation documents",
          "A headache log: date, how long it lasted, and what you had to stop doing",
          "Medication and urgent care records tied to attacks",
          "Work records or statements showing missed or interrupted work",
          "Lay statements from you or people who know the condition (VA Form 21-10210)"
        ],
        "links": [
          {
            "text": "VA.gov: evidence needed",
            "url": "https://www.va.gov/disability/how-to-file-claim/evidence-needed/"
          },
          {
            "text": "Which DBQ applies: Headaches (including Migraines)",
            "url": "https://esbeincorporated.org/dbq-guide"
          }
        ]
      }
    ],
    "mdPath": "/conditions/migraines.md",
    "aiSummary": "The VA rating criteria for migraine (diagnostic code 8100): 0, 10, 30 and 50 percent, what frequency has to do with it, 2027 monthly rates and useful records.",
    "lastUpdated": "2026-12-26",
    "related": [
      {
        "text": "VA disability calculator",
        "url": "https://esbeincorporated.org/va-disability-calculator"
      },
      {
        "text": "All VA rating guides",
        "url": "https://esbeincorporated.org/va-guides"
      },
      {
        "text": "How to file a VA disability claim",
        "url": "https://esbeincorporated.org/va-claim-guide"
      },
      {
        "text": "AIVA Claims — create your free account",
        "url": "https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&utm_medium=nonprofit_site&utm_campaign=guide_cta"
      }
    ]
  },
  {
    "path": "/conditions/ptsd",
    "title": "PTSD VA Rating Criteria (0 to 100%) | ESBE",
    "h1": "PTSD VA rating criteria",
    "description": "How VA rates PTSD under the General Rating Formula for Mental Disorders: 0, 10, 30, 50, 70 and 100 percent, the stressor rules in 38 CFR 3.304(f), and 2027 monthly rates.",
    "crumb": "PTSD",
    "eyebrow": "CONDITION GUIDE",
    "sections": [
      {
        "id": "rating-criteria",
        "eyebrow": "RATING CRITERIA",
        "heading": "One formula for mental disorders.",
        "paragraphs": [
          "PTSD (diagnostic code 9411) is rated under the General Rating Formula for Mental Disorders. Each level describes occupational and social impairment. The listed symptoms are examples of that level, introduced by the words such symptoms as.",
          "If you are in crisis now, the Veterans Crisis Line is free and confidential: call 988 and press 1, or text 838255."
        ],
        "table": {
          "caption": "38 CFR 4.130, General Rating Formula for Mental Disorders",
          "head": [
            "Rating",
            "Criteria, quoted from the rating schedule",
            "Monthly, veteran alone (from December 1, 2026)"
          ],
          "rows": [
            [
              "100%",
              "Total occupational and social impairment, due to such symptoms as: gross impairment in thought processes or communication; persistent delusions or hallucinations; grossly inappropriate behavior; persistent danger of hurting self or others; intermittent inability to perform activities of daily living (including maintenance of minimal personal hygiene); disorientation to time or place; memory loss for names of close relatives, own occupation, or own name.",
              "$4,080.37"
            ],
            [
              "70%",
              "Occupational and social impairment, with deficiencies in most areas, such as work, school, family relations, judgment, thinking, or mood, due to such symptoms as: suicidal ideation; obsessional rituals which interfere with routine activities; speech intermittently illogical, obscure, or irrelevant; near-continuous panic or depression affecting the ability to function independently, appropriately and effectively; impaired impulse control (such as unprovoked irritability with periods of violence); spatial disorientation; neglect of personal appearance and hygiene; difficulty in adapting to stressful circumstances (including work or a worklike setting); inability to establish and maintain effective relationships.",
              "$1,873.55"
            ],
            [
              "50%",
              "Occupational and social impairment with reduced reliability and productivity due to such symptoms as: flattened affect; circumstantial, circumlocutory, or stereotyped speech; panic attacks more than once a week; difficulty in understanding complex commands; impairment of short- and long-term memory (e.g., retention of only highly learned material, forgetting to complete tasks); impaired judgment; impaired abstract thinking; disturbances of motivation and mood; difficulty in establishing and maintaining effective work and social relationships.",
              "$1,173.68"
            ],
            [
              "30%",
              "Occupational and social impairment with occasional decrease in work efficiency and intermittent periods of inability to perform occupational tasks (although generally functioning satisfactorily, with routine behavior, self-care, and conversation normal), due to such symptoms as: depressed mood, anxiety, suspiciousness, panic attacks (weekly or less often), chronic sleep impairment, mild memory loss (such as forgetting names, directions, recent events).",
              "$572.36"
            ],
            [
              "10%",
              "Occupational and social impairment due to mild or transient symptoms which decrease work efficiency and ability to perform occupational tasks only during periods of significant stress, or symptoms controlled by continuous medication.",
              "$186.92"
            ],
            [
              "0%",
              "A mental condition has been formally diagnosed, but symptoms are not severe enough either to interfere with occupational and social functioning or to require continuous medication.",
              "$0.00"
            ]
          ]
        },
        "links": [
          {
            "text": "38 CFR 4.130 — mental disorder ratings (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-4.130"
          }
        ],
        "after": [
          "When a mental disorder that develops in service from a highly stressful event is severe enough to bring about release from active service, VA assigns at least 50 percent and schedules an examination within six months of discharge (38 CFR 4.129).",
          "Source text as shown by eCFR on December 22, 2026. Rules change; check the linked section for the current wording. VA assigns the rating, and no page can tell you what yours will be."
        ]
      },
      {
        "id": "payment",
        "eyebrow": "PAYMENT",
        "heading": "What the percentages pay.",
        "paragraphs": [
          "The dollar column is the published rate if that rating were your only one and you had no dependents. Several ratings are combined, not added, so one condition rarely adds its full table amount on top of another."
        ],
        "links": [
          {
            "text": "Combine your ratings with the calculator",
            "url": "https://esbeincorporated.org/va-disability-calculator"
          },
          {
            "text": "VA.gov: current compensation rates",
            "url": "https://www.va.gov/disability/compensation-rates/veteran-rates/"
          }
        ]
      },
      {
        "id": "stressor",
        "eyebrow": "THE STRESSOR",
        "heading": "PTSD has its own service-connection rule.",
        "paragraphs": [
          "Service connection for PTSD requires medical evidence diagnosing it, a medical link between current symptoms and an in-service stressor, and credible supporting evidence that the stressor happened.",
          "In some situations your own testimony may be enough to establish the stressor when it fits the circumstances of your service and nothing clearly shows otherwise: combat, prisoner-of-war experience, PTSD diagnosed during service, or fear of hostile military or terrorist activity confirmed by a VA or VA-contracted psychiatrist or psychologist. For claims based on in-service personal assault, evidence from outside service records can corroborate the account."
        ],
        "links": [
          {
            "text": "38 CFR 3.304 — direct service connection, paragraph (f) for PTSD (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.304"
          },
          {
            "text": "VA.gov: PTSD compensation",
            "url": "https://www.va.gov/disability/eligibility/ptsd/"
          }
        ]
      },
      {
        "id": "service-connection",
        "eyebrow": "SERVICE CONNECTION",
        "heading": "A rating comes after service connection.",
        "paragraphs": [
          "VA rates a condition only once it is service connected. For a direct claim VA generally looks for a current condition, an event, injury or illness during service, and a link between the two. A condition can also be service connected as secondary: caused by, or made worse beyond its natural progress by, a condition that is already service connected. For aggravation, VA needs medical evidence of the baseline severity."
        ],
        "links": [
          {
            "text": "38 CFR 3.303 — principles of service connection (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.303"
          },
          {
            "text": "38 CFR 3.310 — secondary service connection (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.310"
          },
          {
            "text": "VA.gov: evidence needed for your claim",
            "url": "https://www.va.gov/disability/how-to-file-claim/evidence-needed/"
          },
          {
            "text": "When a claim needs a nexus letter",
            "url": "https://esbeincorporated.org/nexus-letter"
          }
        ]
      },
      {
        "id": "evidence",
        "eyebrow": "EVIDENCE",
        "heading": "Records that speak to the criteria.",
        "paragraphs": [
          "VA decides on the evidence in your file. Useful records usually include:"
        ],
        "bullets": [
          "A current diagnosis and your treatment records",
          "Service treatment records and your DD214 or other separation documents",
          "Mental health treatment records",
          "A description of the in-service event, with dates and places as well as you know them",
          "Statements about changes in work, sleep and relationships",
          "Lay statements from you or people who know the condition (VA Form 21-10210)"
        ],
        "links": [
          {
            "text": "VA.gov: evidence needed",
            "url": "https://www.va.gov/disability/how-to-file-claim/evidence-needed/"
          },
          {
            "text": "Which DBQ applies: Initial PTSD is not a public-use DBQ; PTSD Review is",
            "url": "https://esbeincorporated.org/dbq-guide"
          }
        ]
      }
    ],
    "mdPath": "/conditions/ptsd.md",
    "aiSummary": "How VA rates PTSD under the General Rating Formula for Mental Disorders: 0, 10, 30, 50, 70 and 100 percent, the stressor rules in 38 CFR 3.304(f), and 2027 monthly rates.",
    "lastUpdated": "2026-12-26",
    "related": [
      {
        "text": "VA disability calculator",
        "url": "https://esbeincorporated.org/va-disability-calculator"
      },
      {
        "text": "All VA rating guides",
        "url": "https://esbeincorporated.org/va-guides"
      },
      {
        "text": "How to file a VA disability claim",
        "url": "https://esbeincorporated.org/va-claim-guide"
      },
      {
        "text": "AIVA Claims — create your free account",
        "url": "https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&utm_medium=nonprofit_site&utm_campaign=guide_cta"
      }
    ]
  },
  {
    "path": "/conditions/gerd",
    "title": "GERD VA Rating: Diagnostic Code 7206 | ESBE",
    "h1": "GERD VA rating",
    "description": "The current VA rating criteria for gastroesophageal reflux disease (diagnostic code 7206, added May 19, 2024): 0 to 80 percent, the documentation required, and 2027 monthly rates.",
    "crumb": "GERD",
    "eyebrow": "CONDITION GUIDE",
    "sections": [
      {
        "id": "rating-criteria",
        "eyebrow": "RATING CRITERIA",
        "heading": "Diagnostic code 7206.",
        "paragraphs": [
          "GERD has had its own diagnostic code since May 19, 2024. Each compensable level below is written in terms of esophageal stricture, so reflux symptoms alone are not what the current wording measures. Older decisions were made under different criteria."
        ],
        "table": {
          "caption": "38 CFR 4.114, diagnostic code 7206",
          "head": [
            "Rating",
            "Criteria, quoted from the rating schedule",
            "Monthly, veteran alone (from December 1, 2026)"
          ],
          "rows": [
            [
              "80%",
              "Documented history of recurrent or refractory esophageal stricture(s) causing dysphagia with at least one of the symptoms present: (1) aspiration, (2) undernutrition, and/or (3) substantial weight loss as defined by § 4.112(a) and treatment with either surgical correction of esophageal stricture(s) or percutaneous esophago-gastrointestinal tube (PEG tube)",
              "$2,177.83"
            ],
            [
              "50%",
              "Documented history of recurrent or refractory esophageal stricture(s) causing dysphagia which requires at least one of the following (1) dilatation 3 or more times per year, (2) dilatation using steroids at least one time per year, or (3) esophageal stent placement",
              "$1,173.68"
            ],
            [
              "30%",
              "Documented history of recurrent esophageal stricture(s) causing dysphagia which requires dilatation no more than 2 times per year",
              "$572.36"
            ],
            [
              "10%",
              "Documented history of esophageal stricture(s) that requires daily medications to control dysphagia otherwise asymptomatic",
              "$186.92"
            ],
            [
              "0%",
              "Documented history without daily symptoms or requirement for daily medications",
              "$0.00"
            ]
          ]
        },
        "links": [
          {
            "text": "38 CFR 4.114 — digestive system ratings (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-4.114"
          }
        ],
        "after": [
          "Note (1): Findings must be documented by barium swallow, computerized tomography, or esophagogastroduodenoscopy.",
          "Note (2): Non-gastrointestinal complications of procedures should be rated under the appropriate system.",
          "Note (3): This diagnostic code applies, but is not limited to, esophagitis, mechanical or chemical; Mallory Weiss syndrome (bleeding at junction of esophagus and stomach due to tears) due to caustic ingestion of alkali or acid; drug-induced or infectious esophagitis due to Candida, virus, or other organism; idiopathic eosinophilic, or lymphocytic esophagitis; esophagitis due to radiation therapy; esophagitis due to peptic stricture; and any esophageal condition that requires treatment with sclerotherapy.",
          "Note (4): Recurrent esophageal stricture is defined as the inability to maintain target esophageal diameter beyond 4 weeks after the target diameter has been achieved.",
          "Note (5): Refractory esophageal stricture is defined as the inability to achieve target esophageal diameter despite receiving no fewer than 5 dilatation sessions performed at 2-week intervals.",
          "Source text as shown by eCFR on December 22, 2026. Rules change; check the linked section for the current wording. VA assigns the rating, and no page can tell you what yours will be."
        ]
      },
      {
        "id": "payment",
        "eyebrow": "PAYMENT",
        "heading": "What the percentages pay.",
        "paragraphs": [
          "The dollar column is the published rate if that rating were your only one and you had no dependents. Several ratings are combined, not added, so one condition rarely adds its full table amount on top of another."
        ],
        "links": [
          {
            "text": "Combine your ratings with the calculator",
            "url": "https://esbeincorporated.org/va-disability-calculator"
          },
          {
            "text": "VA.gov: current compensation rates",
            "url": "https://www.va.gov/disability/compensation-rates/veteran-rates/"
          }
        ]
      },
      {
        "id": "service-connection",
        "eyebrow": "SERVICE CONNECTION",
        "heading": "A rating comes after service connection.",
        "paragraphs": [
          "VA rates a condition only once it is service connected. For a direct claim VA generally looks for a current condition, an event, injury or illness during service, and a link between the two. A condition can also be service connected as secondary: caused by, or made worse beyond its natural progress by, a condition that is already service connected. For aggravation, VA needs medical evidence of the baseline severity."
        ],
        "links": [
          {
            "text": "38 CFR 3.303 — principles of service connection (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.303"
          },
          {
            "text": "38 CFR 3.310 — secondary service connection (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.310"
          },
          {
            "text": "VA.gov: evidence needed for your claim",
            "url": "https://www.va.gov/disability/how-to-file-claim/evidence-needed/"
          },
          {
            "text": "When a claim needs a nexus letter",
            "url": "https://esbeincorporated.org/nexus-letter"
          }
        ]
      },
      {
        "id": "evidence",
        "eyebrow": "EVIDENCE",
        "heading": "Records that speak to the criteria.",
        "paragraphs": [
          "VA decides on the evidence in your file. Useful records usually include:"
        ],
        "bullets": [
          "A current diagnosis and your treatment records",
          "Service treatment records and your DD214 or other separation documents",
          "Barium swallow, CT or upper endoscopy (EGD) reports",
          "Records of any dilatation or stent procedures, with dates",
          "Current medication list and why each was prescribed",
          "Lay statements from you or people who know the condition (VA Form 21-10210)"
        ],
        "links": [
          {
            "text": "VA.gov: evidence needed",
            "url": "https://www.va.gov/disability/how-to-file-claim/evidence-needed/"
          },
          {
            "text": "Which DBQ applies: Esophageal Disorders",
            "url": "https://esbeincorporated.org/dbq-guide"
          }
        ]
      }
    ],
    "mdPath": "/conditions/gerd.md",
    "aiSummary": "The current VA rating criteria for gastroesophageal reflux disease (diagnostic code 7206, added May 19, 2024): 0 to 80 percent, the documentation required, and 2027 monthly rates.",
    "lastUpdated": "2026-12-26",
    "related": [
      {
        "text": "VA disability calculator",
        "url": "https://esbeincorporated.org/va-disability-calculator"
      },
      {
        "text": "All VA rating guides",
        "url": "https://esbeincorporated.org/va-guides"
      },
      {
        "text": "How to file a VA disability claim",
        "url": "https://esbeincorporated.org/va-claim-guide"
      },
      {
        "text": "AIVA Claims — create your free account",
        "url": "https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&utm_medium=nonprofit_site&utm_campaign=guide_cta"
      }
    ]
  },
  {
    "path": "/conditions/hypertension",
    "title": "Hypertension (High Blood Pressure) VA Rating | ESBE",
    "h1": "Hypertension VA rating",
    "description": "The VA rating criteria for hypertension (diagnostic code 7101): 10, 20, 40 and 60 percent, the blood pressure reading rule, Agent Orange and one-year presumptions, and 2027 rates.",
    "crumb": "Hypertension",
    "eyebrow": "CONDITION GUIDE",
    "sections": [
      {
        "id": "rating-criteria",
        "eyebrow": "RATING CRITERIA",
        "heading": "Diagnostic code 7101.",
        "paragraphs": [
          "Hypertension ratings turn on where your diastolic or systolic readings predominantly fall. Readings that do not reach the 10 percent wording can still be service connected at a noncompensable level."
        ],
        "table": {
          "caption": "38 CFR 4.104, diagnostic code 7101",
          "head": [
            "Rating",
            "Criteria, quoted from the rating schedule",
            "Monthly, veteran alone (from December 1, 2026)"
          ],
          "rows": [
            [
              "60%",
              "Diastolic pressure predominantly 130 or more",
              "$1,486.68"
            ],
            [
              "40%",
              "Diastolic pressure predominantly 120 or more",
              "$824.49"
            ],
            [
              "20%",
              "Diastolic pressure predominantly 110 or more, or; systolic pressure predominantly 200 or more",
              "$369.50"
            ],
            [
              "10%",
              "Diastolic pressure predominantly 100 or more, or; systolic pressure predominantly 160 or more, or; minimum evaluation for an individual with a history of diastolic pressure predominantly 100 or more who requires continuous medication for control",
              "$186.92"
            ]
          ]
        },
        "links": [
          {
            "text": "38 CFR 4.104 — cardiovascular ratings (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-4.104"
          }
        ],
        "after": [
          "Note (1): Hypertension or isolated systolic hypertension must be confirmed by readings taken two or more times on at least three different days. For purposes of this section, the term hypertension means that the diastolic blood pressure is predominantly 90mm. or greater, and isolated systolic hypertension means that the systolic blood pressure is predominantly 160mm. or greater with a diastolic blood pressure of less than 90mm.",
          "Note (2): Evaluate hypertension due to aortic insufficiency or hyperthyroidism, which is usually the isolated systolic type, as part of the condition causing it rather than by a separate evaluation.",
          "Note (3): Evaluate hypertension separately from hypertensive heart disease and other types of heart disease.",
          "Source text as shown by eCFR on December 22, 2026. Rules change; check the linked section for the current wording. VA assigns the rating, and no page can tell you what yours will be."
        ]
      },
      {
        "id": "payment",
        "eyebrow": "PAYMENT",
        "heading": "What the percentages pay.",
        "paragraphs": [
          "The dollar column is the published rate if that rating were your only one and you had no dependents. Several ratings are combined, not added, so one condition rarely adds its full table amount on top of another."
        ],
        "links": [
          {
            "text": "Combine your ratings with the calculator",
            "url": "https://esbeincorporated.org/va-disability-calculator"
          },
          {
            "text": "VA.gov: current compensation rates",
            "url": "https://www.va.gov/disability/compensation-rates/veteran-rates/"
          }
        ]
      },
      {
        "id": "service-connection",
        "eyebrow": "SERVICE CONNECTION",
        "heading": "A rating comes after service connection.",
        "paragraphs": [
          "VA rates a condition only once it is service connected. For a direct claim VA generally looks for a current condition, an event, injury or illness during service, and a link between the two. A condition can also be service connected as secondary: caused by, or made worse beyond its natural progress by, a condition that is already service connected. For aggravation, VA needs medical evidence of the baseline severity.",
          "Two presumptions can apply. The PACT Act added high blood pressure to the Agent Orange presumptive conditions. Separately, hypertension that shows up to a compensable degree within one year after separation can be presumed connected for qualifying service, which generally means at least 90 days of active, continuous service."
        ],
        "links": [
          {
            "text": "38 CFR 3.303 — principles of service connection (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.303"
          },
          {
            "text": "38 CFR 3.310 — secondary service connection (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.310"
          },
          {
            "text": "VA.gov: evidence needed for your claim",
            "url": "https://www.va.gov/disability/how-to-file-claim/evidence-needed/"
          },
          {
            "text": "When a claim needs a nexus letter",
            "url": "https://esbeincorporated.org/nexus-letter"
          },
          {
            "text": "VA.gov: Agent Orange exposure and compensation",
            "url": "https://www.va.gov/disability/eligibility/hazardous-materials-exposure/agent-orange/"
          },
          {
            "text": "38 CFR 3.309 — diseases with presumptive service connection (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.309"
          },
          {
            "text": "38 CFR 3.307 — time limits for presumptions (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.307"
          }
        ]
      },
      {
        "id": "evidence",
        "eyebrow": "EVIDENCE",
        "heading": "Records that speak to the criteria.",
        "paragraphs": [
          "VA decides on the evidence in your file. Useful records usually include:"
        ],
        "bullets": [
          "A current diagnosis and your treatment records",
          "Service treatment records and your DD214 or other separation documents",
          "Blood pressure readings across at least three different days",
          "When blood pressure medication started and the readings before it",
          "Service dates and locations if you are relying on a presumption",
          "Lay statements from you or people who know the condition (VA Form 21-10210)"
        ],
        "links": [
          {
            "text": "VA.gov: evidence needed",
            "url": "https://www.va.gov/disability/how-to-file-claim/evidence-needed/"
          },
          {
            "text": "Which DBQ applies: Hypertension",
            "url": "https://esbeincorporated.org/dbq-guide"
          }
        ]
      }
    ],
    "mdPath": "/conditions/hypertension.md",
    "aiSummary": "The VA rating criteria for hypertension (diagnostic code 7101): 10, 20, 40 and 60 percent, the blood pressure reading rule, Agent Orange and one-year presumptions, and 2027 rates.",
    "lastUpdated": "2026-12-26",
    "related": [
      {
        "text": "VA disability calculator",
        "url": "https://esbeincorporated.org/va-disability-calculator"
      },
      {
        "text": "All VA rating guides",
        "url": "https://esbeincorporated.org/va-guides"
      },
      {
        "text": "How to file a VA disability claim",
        "url": "https://esbeincorporated.org/va-claim-guide"
      },
      {
        "text": "AIVA Claims — create your free account",
        "url": "https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&utm_medium=nonprofit_site&utm_campaign=guide_cta"
      }
    ]
  },
  {
    "path": "/conditions/ibs",
    "title": "IBS VA Rating (10, 20, 30%): Code 7319 | ESBE",
    "h1": "Irritable bowel syndrome (IBS) VA rating",
    "description": "The current VA rating criteria for irritable bowel syndrome (diagnostic code 7319): 10, 20 and 30 percent based on how often abdominal pain occurs, plus the Gulf War rule and 2027 rates.",
    "crumb": "IBS",
    "eyebrow": "CONDITION GUIDE",
    "sections": [
      {
        "id": "rating-criteria",
        "eyebrow": "RATING CRITERIA",
        "heading": "Diagnostic code 7319.",
        "paragraphs": [
          "IBS criteria changed on May 19, 2024. Each level looks at abdominal pain related to defecation over the previous three months, together with at least two other listed features."
        ],
        "table": {
          "caption": "38 CFR 4.114, diagnostic code 7319",
          "head": [
            "Rating",
            "Criteria, quoted from the rating schedule",
            "Monthly, veteran alone (from December 1, 2026)"
          ],
          "rows": [
            [
              "30%",
              "Abdominal pain related to defecation at least one day per week during the previous three months; and two or more of the following: (1) change in stool frequency, (2) change in stool form, (3) altered stool passage (straining and/or urgency), (4) mucorrhea, (5) abdominal bloating, or (6) subjective distension",
              "$572.36"
            ],
            [
              "20%",
              "Abdominal pain related to defecation for at least three days per month during the previous three months; and two or more of the following: (1) change in stool frequency, (2) change in stool form, (3) altered stool passage (straining and/or urgency), (4) mucorrhea, (5) abdominal bloating, or (6) subjective distension",
              "$369.50"
            ],
            [
              "10%",
              "Abdominal pain related to defecation at least once during the previous three months; and two or more of the following: (1) change in stool frequency, (2) change in stool form, (3) altered stool passage (straining and/or urgency), (4) mucorrhea, (5) abdominal bloating, or (6) subjective distension",
              "$186.92"
            ]
          ]
        },
        "links": [
          {
            "text": "38 CFR 4.114 — digestive system ratings (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-4.114"
          }
        ],
        "after": [
          "Note: This diagnostic code may include functional digestive disorders (see § 3.317 of this chapter), such as dyspepsia, functional bloating and constipation, and diarrhea. Evaluate other symptoms of a functional digestive disorder not encompassed by this diagnostic code under the appropriate diagnostic code, to include gastrointestinal dysmotility syndrome (DC 7356), following the general principles of § 4.14 and this section.",
          "Source text as shown by eCFR on December 22, 2026. Rules change; check the linked section for the current wording. VA assigns the rating, and no page can tell you what yours will be."
        ]
      },
      {
        "id": "payment",
        "eyebrow": "PAYMENT",
        "heading": "What the percentages pay.",
        "paragraphs": [
          "The dollar column is the published rate if that rating were your only one and you had no dependents. Several ratings are combined, not added, so one condition rarely adds its full table amount on top of another."
        ],
        "links": [
          {
            "text": "Combine your ratings with the calculator",
            "url": "https://esbeincorporated.org/va-disability-calculator"
          },
          {
            "text": "VA.gov: current compensation rates",
            "url": "https://www.va.gov/disability/compensation-rates/veteran-rates/"
          }
        ]
      },
      {
        "id": "service-connection",
        "eyebrow": "SERVICE CONNECTION",
        "heading": "A rating comes after service connection.",
        "paragraphs": [
          "VA rates a condition only once it is service connected. For a direct claim VA generally looks for a current condition, an event, injury or illness during service, and a link between the two. A condition can also be service connected as secondary: caused by, or made worse beyond its natural progress by, a condition that is already service connected. For aggravation, VA needs medical evidence of the baseline severity.",
          "For Persian Gulf War veterans, 38 CFR 3.317 lists functional gastrointestinal disorders, including IBS, among the chronic disabilities it can cover. It requires qualifying service in Southwest Asia and that the condition appear during that service or reach 10 percent by a date set in the rule (December 31, 2026 as shown by eCFR on December 22, 2026). Read the current text before relying on it."
        ],
        "links": [
          {
            "text": "38 CFR 3.303 — principles of service connection (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.303"
          },
          {
            "text": "38 CFR 3.310 — secondary service connection (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.310"
          },
          {
            "text": "VA.gov: evidence needed for your claim",
            "url": "https://www.va.gov/disability/how-to-file-claim/evidence-needed/"
          },
          {
            "text": "When a claim needs a nexus letter",
            "url": "https://esbeincorporated.org/nexus-letter"
          },
          {
            "text": "38 CFR 3.317 — Persian Gulf veterans (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.317"
          }
        ]
      },
      {
        "id": "evidence",
        "eyebrow": "EVIDENCE",
        "heading": "Records that speak to the criteria.",
        "paragraphs": [
          "VA decides on the evidence in your file. Useful records usually include:"
        ],
        "bullets": [
          "A current diagnosis and your treatment records",
          "Service treatment records and your DD214 or other separation documents",
          "A three-month symptom diary covering pain days and bowel changes",
          "Gastroenterology notes and test results",
          "Service dates and locations if you are relying on the Gulf War rule",
          "Lay statements from you or people who know the condition (VA Form 21-10210)"
        ],
        "links": [
          {
            "text": "VA.gov: evidence needed",
            "url": "https://www.va.gov/disability/how-to-file-claim/evidence-needed/"
          },
          {
            "text": "Which DBQ applies: Intestinal Conditions",
            "url": "https://esbeincorporated.org/dbq-guide"
          }
        ]
      }
    ],
    "mdPath": "/conditions/ibs.md",
    "aiSummary": "The current VA rating criteria for irritable bowel syndrome (diagnostic code 7319): 10, 20 and 30 percent based on how often abdominal pain occurs, plus the Gulf War rule and 2027 rates.",
    "lastUpdated": "2026-12-26",
    "related": [
      {
        "text": "VA disability calculator",
        "url": "https://esbeincorporated.org/va-disability-calculator"
      },
      {
        "text": "All VA rating guides",
        "url": "https://esbeincorporated.org/va-guides"
      },
      {
        "text": "How to file a VA disability claim",
        "url": "https://esbeincorporated.org/va-claim-guide"
      },
      {
        "text": "AIVA Claims — create your free account",
        "url": "https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&utm_medium=nonprofit_site&utm_campaign=guide_cta"
      }
    ]
  },
  {
    "path": "/conditions/sinusitis",
    "title": "Sinusitis and Rhinitis VA Rating | ESBE",
    "h1": "Sinusitis and rhinitis VA ratings",
    "description": "VA rating criteria for chronic sinusitis (diagnostic codes 6510 to 6514) and allergic rhinitis (6522), the burn pit and particulate matter presumption, and 2027 monthly rates.",
    "crumb": "Sinusitis and rhinitis",
    "eyebrow": "CONDITION GUIDE",
    "sections": [
      {
        "id": "rating-criteria",
        "eyebrow": "RATING CRITERIA",
        "heading": "Chronic sinusitis: codes 6510 to 6514.",
        "paragraphs": [
          "Sinusitis ratings count incapacitating and non-incapacitating episodes. An incapacitating episode means one that requires bed rest and treatment by a physician."
        ],
        "table": {
          "caption": "38 CFR 4.97, General Rating Formula for Sinusitis",
          "head": [
            "Rating",
            "Criteria, quoted from the rating schedule",
            "Monthly, veteran alone (from December 1, 2026)"
          ],
          "rows": [
            [
              "50%",
              "Following radical surgery with chronic osteomyelitis, or; near constant sinusitis characterized by headaches, pain and tenderness of affected sinus, and purulent discharge or crusting after repeated surgeries",
              "$1,173.68"
            ],
            [
              "30%",
              "Three or more incapacitating episodes per year of sinusitis requiring prolonged (lasting four to six weeks) antibiotic treatment, or; more than six non-incapacitating episodes per year of sinusitis characterized by headaches, pain, and purulent discharge or crusting",
              "$572.36"
            ],
            [
              "10%",
              "One or two incapacitating episodes per year of sinusitis requiring prolonged (lasting four to six weeks) antibiotic treatment, or; three to six non-incapacitating episodes per year of sinusitis characterized by headaches, pain, and purulent discharge or crusting",
              "$186.92"
            ],
            [
              "0%",
              "Detected by X-ray only",
              "$0.00"
            ]
          ]
        },
        "links": [
          {
            "text": "38 CFR 4.97 — respiratory system ratings (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-4.97"
          }
        ],
        "after": [
          "Source text as shown by eCFR on December 22, 2026. Rules change; check the linked section for the current wording. VA assigns the rating, and no page can tell you what yours will be."
        ]
      },
      {
        "id": "payment",
        "eyebrow": "PAYMENT",
        "heading": "What the percentages pay.",
        "paragraphs": [
          "The dollar column is the published rate if that rating were your only one and you had no dependents. Several ratings are combined, not added, so one condition rarely adds its full table amount on top of another."
        ],
        "links": [
          {
            "text": "Combine your ratings with the calculator",
            "url": "https://esbeincorporated.org/va-disability-calculator"
          },
          {
            "text": "VA.gov: current compensation rates",
            "url": "https://www.va.gov/disability/compensation-rates/veteran-rates/"
          }
        ]
      },
      {
        "id": "rhinitis",
        "eyebrow": "RHINITIS",
        "heading": "Allergic or vasomotor rhinitis: code 6522.",
        "table": {
          "caption": "38 CFR 4.97, diagnostic code 6522",
          "head": [
            "Rating",
            "Criteria, quoted from the rating schedule",
            "Monthly, veteran alone (from December 1, 2026)"
          ],
          "rows": [
            [
              "30%",
              "With polyps",
              "$572.36"
            ],
            [
              "10%",
              "Without polyps, but with greater than 50-percent obstruction of nasal passage on both sides or complete obstruction on one side",
              "$186.92"
            ]
          ]
        },
        "links": [
          {
            "text": "38 CFR 4.97 — respiratory system ratings (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-4.97"
          }
        ]
      },
      {
        "id": "service-connection",
        "eyebrow": "SERVICE CONNECTION",
        "heading": "A rating comes after service connection.",
        "paragraphs": [
          "VA rates a condition only once it is service connected. For a direct claim VA generally looks for a current condition, an event, injury or illness during service, and a link between the two. A condition can also be service connected as secondary: caused by, or made worse beyond its natural progress by, a condition that is already service connected. For aggravation, VA needs medical evidence of the baseline severity.",
          "Asthma, rhinitis and sinusitis (including rhinosinusitis) are presumed connected to fine particulate matter exposure for qualifying service: the Southwest Asia theater during the Persian Gulf War, or Afghanistan, Syria, Djibouti or Uzbekistan on or after September 19, 2001. The presumption can be rebutted by affirmative evidence."
        ],
        "links": [
          {
            "text": "38 CFR 3.303 — principles of service connection (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.303"
          },
          {
            "text": "38 CFR 3.310 — secondary service connection (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.310"
          },
          {
            "text": "VA.gov: evidence needed for your claim",
            "url": "https://www.va.gov/disability/how-to-file-claim/evidence-needed/"
          },
          {
            "text": "When a claim needs a nexus letter",
            "url": "https://esbeincorporated.org/nexus-letter"
          },
          {
            "text": "38 CFR 3.320 — fine particulate matter presumption (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.320"
          }
        ]
      },
      {
        "id": "evidence",
        "eyebrow": "EVIDENCE",
        "heading": "Records that speak to the criteria.",
        "paragraphs": [
          "VA decides on the evidence in your file. Useful records usually include:"
        ],
        "bullets": [
          "A current diagnosis and your treatment records",
          "Service treatment records and your DD214 or other separation documents",
          "A dated record of episodes, antibiotic courses and how long each lasted",
          "ENT notes and imaging, including any finding of polyps or nasal obstruction",
          "Deployment locations and dates",
          "Lay statements from you or people who know the condition (VA Form 21-10210)"
        ],
        "links": [
          {
            "text": "VA.gov: evidence needed",
            "url": "https://www.va.gov/disability/how-to-file-claim/evidence-needed/"
          },
          {
            "text": "Which DBQ applies: Sinusitis, Rhinitis and Other Conditions of the Nose, Throat, Larynx and Pharynx",
            "url": "https://esbeincorporated.org/dbq-guide"
          }
        ]
      }
    ],
    "mdPath": "/conditions/sinusitis.md",
    "aiSummary": "VA rating criteria for chronic sinusitis (diagnostic codes 6510 to 6514) and allergic rhinitis (6522), the burn pit and particulate matter presumption, and 2027 monthly rates.",
    "lastUpdated": "2026-12-26",
    "related": [
      {
        "text": "VA disability calculator",
        "url": "https://esbeincorporated.org/va-disability-calculator"
      },
      {
        "text": "All VA rating guides",
        "url": "https://esbeincorporated.org/va-guides"
      },
      {
        "text": "How to file a VA disability claim",
        "url": "https://esbeincorporated.org/va-claim-guide"
      },
      {
        "text": "AIVA Claims — create your free account",
        "url": "https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&utm_medium=nonprofit_site&utm_campaign=guide_cta"
      }
    ]
  },
  {
    "path": "/tdiu",
    "title": "TDIU: VA Individual Unemployability Requirements | ESBE",
    "h1": "TDIU: VA Individual Unemployability",
    "description": "TDIU pays at the 100 percent rate when service-connected disabilities keep a veteran from substantially gainful work. The rating thresholds, VA Forms 21-8940 and 21-4192, and evidence.",
    "crumb": "TDIU",
    "eyebrow": "UNEMPLOYABILITY GUIDE",
    "sections": [
      {
        "id": "what",
        "eyebrow": "THE BASICS",
        "heading": "Paid at 100 percent, rating unchanged.",
        "paragraphs": [
          "Total disability based on individual unemployability (TDIU) applies when you cannot get or keep substantially gainful employment because of service-connected disabilities. Compensation is paid at the 100 percent rate ($4,080.37 a month for a veteran alone, from December 1, 2026), while your combined rating stays what it was. Odd jobs and other marginal employment do not count as substantially gainful."
        ],
        "links": [
          {
            "text": "VA.gov: Individual Unemployability",
            "url": "https://www.va.gov/disability/eligibility/special-claims/unemployability/"
          },
          {
            "text": "VA.gov: current compensation rates",
            "url": "https://www.va.gov/disability/compensation-rates/veteran-rates/"
          },
          {
            "text": "38 CFR 4.16 — total ratings based on unemployability (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-4.16"
          }
        ]
      },
      {
        "id": "thresholds",
        "eyebrow": "THRESHOLDS",
        "heading": "The rating requirements.",
        "paragraphs": [
          "The schedular route in 38 CFR 4.16(a) needs one of these:"
        ],
        "bullets": [
          "One service-connected disability rated 60 percent or more; or",
          "Two or more, with at least one rated 40 percent or more and a combined rating of 70 percent or more."
        ],
        "after": [
          "For the 60 percent or 40 percent test, some groups count as one disability: disabilities of one or both arms, or of one or both legs, including the bilateral factor, disabilities from a common cause or single accident, disabilities of one body system, multiple injuries incurred in action, and multiple disabilities incurred as a prisoner of war.",
          "Veterans who are unemployable but do not meet these percentages are to be referred for extra-schedular consideration under 38 CFR 4.16(b). Meeting a threshold does not by itself grant TDIU."
        ],
        "links": [
          {
            "text": "38 CFR 4.16 — total ratings based on unemployability (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-4.16"
          },
          {
            "text": "Check your combined rating",
            "url": "https://esbeincorporated.org/va-disability-calculator"
          }
        ]
      },
      {
        "id": "forms",
        "eyebrow": "FORMS AND EVIDENCE",
        "heading": "What VA asks for.",
        "bullets": [
          "VA Form 21-8940, your application for increased compensation based on unemployability",
          "VA Form 21-4192, employment information completed by your most recent employer",
          "Medical evidence showing how service-connected disabilities prevent steady work",
          "Your work and education history"
        ],
        "links": [
          {
            "text": "VA.gov: about VA Form 21-8940",
            "url": "https://www.va.gov/forms/21-8940/"
          },
          {
            "text": "VA.gov: evidence needed",
            "url": "https://www.va.gov/disability/how-to-file-claim/evidence-needed/"
          }
        ]
      },
      {
        "id": "working",
        "eyebrow": "AFTER A GRANT",
        "heading": "Work and reductions.",
        "paragraphs": [
          "VA may ask you to verify employment status (VA Form 21-4140). Reducing a TDIU-based total rating requires that actual employability be established by clear and convincing evidence. If you start substantially gainful work, the rating may not be reduced solely for that reason unless you keep the occupation for 12 consecutive months.",
          "Marginal employment is generally deemed to exist when earned annual income does not exceed the Census Bureau poverty threshold for one person, and can also be found on the facts above it, such as in a sheltered workshop or family business."
        ],
        "links": [
          {
            "text": "38 CFR 3.343 — continuance of total ratings (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-3.343"
          },
          {
            "text": "38 CFR 4.16 — marginal employment (eCFR)",
            "url": "https://www.ecfr.gov/current/title-38/section-4.16"
          }
        ]
      }
    ],
    "mdPath": "/tdiu.md",
    "aiSummary": "TDIU pays at the 100 percent rate when service-connected disabilities keep a veteran from substantially gainful work. The rating thresholds, VA Forms 21-8940 and 21-4192, and evidence.",
    "lastUpdated": "2026-12-26",
    "related": [
      {
        "text": "VA disability calculator",
        "url": "https://esbeincorporated.org/va-disability-calculator"
      },
      {
        "text": "All VA rating guides",
        "url": "https://esbeincorporated.org/va-guides"
      },
      {
        "text": "How to file a VA disability claim",
        "url": "https://esbeincorporated.org/va-claim-guide"
      },
      {
        "text": "AIVA Claims — create your free account",
        "url": "https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&utm_medium=nonprofit_site&utm_campaign=guide_cta"
      }
    ]
  },
  {
    "path": "/pact-act",
    "title": "PACT Act Presumptive Conditions and Locations | ESBE",
    "h1": "PACT Act: presumptive conditions and locations",
    "description": "Which burn pit, toxic exposure and Agent Orange conditions VA presumes are service connected, the qualifying places and dates, and what to file if you were denied before.",
    "crumb": "PACT Act",
    "eyebrow": "TOXIC EXPOSURE GUIDE",
    "sections": [
      {
        "id": "presumption",
        "eyebrow": "THE BASICS",
        "heading": "What presumptive means.",
        "paragraphs": [
          "The PACT Act expanded VA health care and benefits for veterans exposed to burn pits, Agent Orange and other toxic substances. For a presumptive condition you do not have to prove that service caused it. You still need the diagnosis and the qualifying service, and VA still decides the rating."
        ],
        "links": [
          {
            "text": "VA.gov: the PACT Act and your benefits",
            "url": "https://www.va.gov/resources/the-pact-act-and-your-va-benefits/"
          }
        ]
      },
      {
        "id": "conditions",
        "eyebrow": "BURN PITS",
        "heading": "Burn pit and particulate presumptive conditions.",
        "paragraphs": [
          "Cancers VA lists as presumptive:"
        ],
        "bullets": [
          "Brain cancer",
          "Gastrointestinal cancer of any type",
          "Genitourinary cancer",
          "Glioblastoma",
          "Head cancer of any type",
          "Hematologic and lymphatic cancers",
          "Kidney cancer",
          "Lymphoma of any type",
          "Melanoma",
          "Neck cancer of any type",
          "Pancreatic cancer",
          "Reproductive cancer of any type",
          "Respiratory cancer of any type"
        ],
        "after": [
          "Illnesses VA lists as presumptive: asthma diagnosed after service, chronic bronchitis, chronic obstructive pulmonary disease (COPD), chronic rhinitis, chronic sinusitis, constrictive or obliterative bronchiolitis, emphysema, granulomatous disease, interstitial lung disease, pleuritis, pulmonary fibrosis and sarcoidosis.",
          "List read from VA.gov on December 26, 2026. It includes additions VA made in January 2025."
        ],
        "links": [
          {
            "text": "VA.gov: burn pits and environmental hazards",
            "url": "https://www.va.gov/disability/eligibility/hazardous-materials-exposure/specific-environmental-hazards/"
          },
          {
            "text": "VA.gov: the PACT Act and your benefits",
            "url": "https://www.va.gov/resources/the-pact-act-and-your-va-benefits/"
          },
          {
            "text": "Sinusitis and rhinitis rating criteria",
            "url": "https://esbeincorporated.org/conditions/sinusitis"
          }
        ]
      },
      {
        "id": "locations",
        "eyebrow": "WHERE AND WHEN",
        "heading": "Burn pit exposure locations.",
        "table": {
          "caption": "Presumption of exposure, including the airspace above each location",
          "head": [
            "Served on or after",
            "Locations"
          ],
          "rows": [
            [
              "September 11, 2001",
              "Afghanistan, Djibouti, Egypt, Jordan, Lebanon, Syria, Uzbekistan, Yemen"
            ],
            [
              "August 2, 1990",
              "Bahrain, Iraq, Kuwait, Oman, Qatar, Saudi Arabia, Somalia, United Arab Emirates, the Arabian Sea, Gulf of Aden, Gulf of Oman, neutral zone between Iraq and Saudi Arabia, Persian Gulf and Red Sea"
            ]
          ]
        },
        "after": [
          "If your condition or location is not listed you can still file, with evidence connecting the condition to your service."
        ],
        "links": [
          {
            "text": "VA.gov: burn pits and environmental hazards",
            "url": "https://www.va.gov/disability/eligibility/hazardous-materials-exposure/specific-environmental-hazards/"
          }
        ]
      },
      {
        "id": "agent-orange",
        "eyebrow": "VIETNAM ERA",
        "heading": "Agent Orange additions.",
        "paragraphs": [
          "The PACT Act added two Agent Orange presumptive conditions, high blood pressure and monoclonal gammopathy of undetermined significance (MGUS), and these presumptive locations:"
        ],
        "bullets": [
          "Any U.S. or Royal Thai military base in Thailand, January 9, 1962 through June 30, 1976",
          "Laos, December 1, 1965 through September 30, 1969",
          "Cambodia at Mimot or Krek, Kampong Cham Province, April 16 through April 30, 1969",
          "Guam or American Samoa or their territorial waters, January 9, 1962 through July 31, 1980",
          "Johnston Atoll or a ship that called there, January 1, 1972 through September 30, 1977"
        ],
        "after": [
          "These are additions, not the full list of Agent Orange locations or conditions. The PACT Act also added radiation response efforts at Enewetak Atoll, Palomares and Thule."
        ],
        "links": [
          {
            "text": "VA.gov: Agent Orange exposure and compensation",
            "url": "https://www.va.gov/disability/eligibility/hazardous-materials-exposure/agent-orange/"
          },
          {
            "text": "VA.gov: the PACT Act and your benefits",
            "url": "https://www.va.gov/resources/the-pact-act-and-your-va-benefits/"
          },
          {
            "text": "Hypertension rating criteria",
            "url": "https://esbeincorporated.org/conditions/hypertension"
          }
        ]
      },
      {
        "id": "what-to-file",
        "eyebrow": "WHAT TO FILE",
        "heading": "New claim or supplemental claim.",
        "bullets": [
          "Never claimed the condition: file a disability claim.",
          "Denied before, and the condition is now presumptive: VA encourages a Supplemental Claim.",
          "Claim already pending: VA says you do not need to do anything; it will consider the presumption.",
          "Not ready yet: an intent to file can protect a potential effective date while you gather records."
        ],
        "after": [
          "VA also offers toxic exposure screenings to every veteran enrolled in VA health care. Survivors may have their own benefits, including Dependency and Indemnity Compensation."
        ],
        "links": [
          {
            "text": "VA.gov: supplemental claims",
            "url": "https://www.va.gov/decision-reviews/supplemental-claim/"
          },
          {
            "text": "VA.gov: your intent to file",
            "url": "https://www.va.gov/resources/your-intent-to-file-a-va-claim/"
          },
          {
            "text": "How to file a VA disability claim",
            "url": "https://esbeincorporated.org/va-claim-guide"
          }
        ]
      }
    ],
    "mdPath": "/pact-act.md",
    "aiSummary": "Which burn pit, toxic exposure and Agent Orange conditions VA presumes are service connected, the qualifying places and dates, and what to file if you were denied before.",
    "lastUpdated": "2026-12-26",
    "related": [
      {
        "text": "VA disability calculator",
        "url": "https://esbeincorporated.org/va-disability-calculator"
      },
      {
        "text": "All VA rating guides",
        "url": "https://esbeincorporated.org/va-guides"
      },
      {
        "text": "How to file a VA disability claim",
        "url": "https://esbeincorporated.org/va-claim-guide"
      },
      {
        "text": "AIVA Claims — create your free account",
        "url": "https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&utm_medium=nonprofit_site&utm_campaign=guide_cta"
      }
    ]
  },
  {
    "path": "/dbq-guide",
    "title": "VA DBQ Guide: Disability Benefits Questionnaires | ESBE",
    "h1": "Disability Benefits Questionnaires (DBQs)",
    "description": "What a VA DBQ is, which DBQs your own health care provider can fill out, which are not for public use, what VA says about cost and authenticity, and how DBQs relate to the C&P exam.",
    "crumb": "DBQ guide",
    "eyebrow": "MEDICAL EVIDENCE GUIDE",
    "sections": [
      {
        "id": "what",
        "eyebrow": "THE BASICS",
        "heading": "A structured medical form.",
        "paragraphs": [
          "A Disability Benefits Questionnaire collects the medical information VA needs to decide a disability claim. Its questions follow what the rating schedule measures. VA publishes many of them so your own health care provider can complete one and you can submit it as evidence.",
          "A DBQ is evidence, not a decision. VA weighs it with everything else in the file and may still schedule its own exam."
        ],
        "links": [
          {
            "text": "VBA: public Disability Benefits Questionnaires",
            "url": "https://www.benefits.va.gov/compensation/dbq_publicdbqs.asp"
          }
        ]
      },
      {
        "id": "rules",
        "eyebrow": "BEFORE YOU PAY ANYONE",
        "heading": "What VA says.",
        "bullets": [
          "VA does not pay or reimburse costs of completing or submitting a DBQ.",
          "In most instances you are entitled to a no-cost disability examination by VA. If VA schedules an exam, you must report for it.",
          "The clinician completes every information block at the bottom, then signs and dates the form.",
          "VA reserves the right to confirm the authenticity of all DBQs."
        ],
        "links": [
          {
            "text": "VBA: public Disability Benefits Questionnaires",
            "url": "https://www.benefits.va.gov/compensation/dbq_publicdbqs.asp"
          }
        ]
      },
      {
        "id": "public",
        "eyebrow": "WHICH FORM",
        "heading": "Common public DBQs.",
        "table": {
          "caption": "Selected public DBQs and the matching guide here",
          "head": [
            "Condition",
            "DBQ name",
            "Guide"
          ],
          "rows": [
            [
              "Sleep apnea",
              "Sleep Apnea",
              "/conditions/sleep-apnea"
            ],
            [
              "Migraine",
              "Headaches (including Migraines)",
              "/conditions/migraines"
            ],
            [
              "GERD",
              "Esophageal Disorders",
              "/conditions/gerd"
            ],
            [
              "High blood pressure",
              "Hypertension",
              "/conditions/hypertension"
            ],
            [
              "IBS",
              "Intestinal Conditions",
              "/conditions/ibs"
            ],
            [
              "Sinusitis, rhinitis",
              "Sinusitis, Rhinitis and Other Conditions of the Nose, Throat, Larynx and Pharynx",
              "/conditions/sinusitis"
            ],
            [
              "Mental health, PTSD review",
              "Mental Disorders; PTSD Review",
              "/conditions/ptsd"
            ],
            [
              "Back and neck",
              "Back (Thoracolumbar Spine); Neck (Cervical Spine)",
              ""
            ],
            [
              "Knee",
              "Knee and Lower Leg",
              ""
            ]
          ]
        },
        "after": [
          "The full list is on the VBA page. That page showed a last update of September 15, 2025 when read on December 26, 2026."
        ],
        "links": [
          {
            "text": "VBA: full list and downloads",
            "url": "https://www.benefits.va.gov/compensation/dbq_publicdbqs.asp"
          }
        ]
      },
      {
        "id": "not-public",
        "eyebrow": "NOT PUBLIC",
        "heading": "DBQs your own provider cannot use.",
        "paragraphs": [
          "VA says these are not available for public use because of regulatory limits or specialized training:"
        ],
        "bullets": [
          "Initial Post Traumatic Stress Disorder (PTSD)",
          "Hearing Loss and Tinnitus",
          "Initial Evaluation of Residuals of Traumatic Brain Injury",
          "Review Evaluation of Residuals of Traumatic Brain Injury",
          "Cold Injury Residuals",
          "Former POW Protocol",
          "General Medical (compensation and pension)",
          "Gulf War General Medical Examination",
          "Medical Opinion",
          "Separation Health Assessment, Part B"
        ],
        "links": [
          {
            "text": "VBA: public Disability Benefits Questionnaires",
            "url": "https://www.benefits.va.gov/compensation/dbq_publicdbqs.asp"
          }
        ]
      },
      {
        "id": "cp-exam",
        "eyebrow": "C&P EXAM",
        "heading": "DBQs and the claim exam.",
        "paragraphs": [
          "At a claim exam the examiner may ask questions from the DBQ for each condition you are claiming. Not every claim needs an exam: when the file already holds enough medical evidence, VA can decide from the records. If you need to reschedule, give at least 48 hours notice."
        ],
        "links": [
          {
            "text": "VA.gov: VA claim exam (C&P exam)",
            "url": "https://www.va.gov/disability/va-claim-exam/"
          },
          {
            "text": "How to file a VA disability claim",
            "url": "https://esbeincorporated.org/va-claim-guide"
          }
        ]
      }
    ],
    "mdPath": "/dbq-guide.md",
    "aiSummary": "What a VA DBQ is, which DBQs your own health care provider can fill out, which are not for public use, what VA says about cost and authenticity, and how DBQs relate to the C&P exam.",
    "lastUpdated": "2026-12-26",
    "related": [
      {
        "text": "VA disability calculator",
        "url": "https://esbeincorporated.org/va-disability-calculator"
      },
      {
        "text": "All VA rating guides",
        "url": "https://esbeincorporated.org/va-guides"
      },
      {
        "text": "How to file a VA disability claim",
        "url": "https://esbeincorporated.org/va-claim-guide"
      },
      {
        "text": "AIVA Claims — create your free account",
        "url": "https://aivaclaims.com/sign-up?utm_source=esbeincorporated.org&utm_medium=nonprofit_site&utm_campaign=guide_cta"
      }
    ]
  }
];
