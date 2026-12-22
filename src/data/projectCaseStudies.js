import { clientProjects, coreProjects, figmaProjects } from './resume';

const CASE_STUDY_ENRICHMENTS = {
  muthoot: {
    overview:
      "The UX redesign project aimed to enhance the usability, accessibility, and overall user experience of Muthoot Finance. Through a comprehensive review of user feedback, usability testing, and analysis of user behavior, several key areas for improvement were identified. The redesign focused on optimizing the user flow, simplifying complex interactions, and improving visual clarity to ensure a seamless and intuitive experience for users.",
    goals: [
      {
        title: "Enhanced Visual Hierarchy",
        desc: "Introduced a new design system with consistent visual hierarchy throughout the web application to guide users' attention and prioritize important information using color, typography, and spacing."
      },
      {
        title: "Improved User Experience",
        desc: "Redesigned core workflows for Branch Users and Branch Managers covering new Gold Loans, Customer details, invoices, Loan Renewal, Loan Closure, and reports."
      },
      {
        title: "Optimized Form Design",
        desc: "Reworked form layouts and input fields to minimize friction and errors during data entry, implementing inline validation and contextual error messages for real-time feedback."
      }
    ],
    impacts:
      "The UX redesign resulted in tangible improvements in user satisfaction, engagement, and task completion rates. Users praised the enhanced usability and intuitiveness of the application, with strong gains in retention and conversion metrics after launching the redesigned screens.",
    uxMethods: [
      "User Persona",
      "Customer Journey Mapping",
      "Information Architecture",
      "Sketching & Paper Wireframes",
      "Heuristic Evaluation"
    ],
    screens: [
      {
        title: "Gold Loan Dashboard & Customer Queue",
        caption:
          "Branch workspace featuring search by GL number or customer name, mobile lookup, Followup today filter (99+), and quick actions for customer accounts.",
        image: "/assets/prithivi/muthoot_mockup.png"
      },
      {
        title: "Gold Loan Renewal Flow",
        caption:
          "Guided two-step renewal workflow (01 Gold Item info, 02 Other Info) with Ornaments/Bangles weight breakdown (76 gms Net Weight, 1,76,000.00 Total eligible Amt), Customer gold ownership declaration, and Loan Details summary (15,000.00 at 11.7%, Receivable 15,050.00).",
        image: "/assets/prithivi/muthoot_mockup.png"
      }
    ]
  },
  "clean-earth": {
    overview:
      "The Clean Earth Scanning Application is an internal solution designed to optimize waste transportation management and enhance operational efficiency within factory environments. Developed for internal staff responsible for incoming waste transportation, vehicle identification, and container documentation, it lets workers scan truck barcodes on arrival and record hazardous and non-hazardous container details accurately.",
    goals: [
      {
        title: "Streamline Vehicle Identification",
        desc: "Simplify truck identification through an intuitive barcode scanning interaction as vehicles arrive at the facility."
      },
      {
        title: "Optimize Registration Workflow",
        desc: "Establish a structured process for capturing and managing incoming waste container details and clear hazardous vs. non-hazardous classification."
      },
      {
        title: "Minimize Effort & Boost Accuracy",
        desc: "Reduce repetitive manual data entry, support consistent information capture, and deliver an accessible mobile experience for operational staff."
      }
    ],
    impacts:
      "Transformed a manual and operationally intensive process into a structured, intuitive, and user-friendly mobile experience. Prioritizing workflow optimization, barcode scanning interactions, and clear information architecture brought better organization and accuracy to truck identification and container documentation.",
    uxMethods: [
      "User Flow Optimization",
      "Mobile-First UX Design",
      "Touch-Friendly Controls",
      "Information Classification",
      "Operational Usability"
    ],
    screens: [
      {
        title: "CoreScan Mobile Barcode & Container App",
        caption:
          "Mobile-first welcome and barcode scanning flow designed for factory staff handling incoming waste trucks and hazardous container documentation.",
        image: "/assets/prithivi/clean_earth_mockup.png"
      }
    ]
  },
  apartworld: {
    overview:
      "ApartWorld is an apartment booking platform designed to help users discover, compare, and book apartments with ease. The web experience brings property discovery, partner login, and booking flows into a clean, modern interface.",
    goals: [
      {
        title: "Effortless Property Discovery",
        desc: "Structure search, highlights, and apartment comparisons so users can evaluate options quickly without clutter."
      },
      {
        title: "Clear Partner Portal Flow",
        desc: "Provide a welcoming, high-contrast partner login and onboarding journey built for reliability and trust."
      },
      {
        title: "Consistent Visual Storytelling",
        desc: "Pair rich property photography with crisp typography and clear call-to-action hierarchy."
      }
    ],
    screens: [
      {
        title: "ApartWorld Web Platform & Partner Portal",
        caption:
          "Landing experience showcasing apartment discovery, partner login, and platform value propositions.",
        image: "/assets/prithivi/apartworld_mockup.png"
      }
    ]
  }
};

export function getAllProjects() {
  return [...clientProjects, ...coreProjects, ...figmaProjects];
}

export function getProjectById(id) {
  if (!id) return null;
  const all = getAllProjects();
  const base = all.find((p) => p.id === id);
  if (!base) return null;

  const extra = CASE_STUDY_ENRICHMENTS[id] || {};
  const title = base.name || base.title;
  const tech = base.tech || base.tags || [];

  return {
    ...base,
    ...extra,
    displayName: title,
    tech,
    overview: extra.overview || base.description,
    problem:
      extra.problem ||
      base.problem ||
      `Designing ${title} required turning complex product requirements into a clear, intuitive, and user-centered digital experience.`,
    features: extra.features || base.features || [],
    contribution:
      extra.contribution ||
      base.contribution ||
      `Designed the ${title} experience end-to-end, focusing on UX research, clear information hierarchy, and polished visual design.`,
    goals: extra.goals || [],
    screens:
      extra.screens ||
      (base.image
        ? [
            {
              title: `${title} — Primary Screen`,
              caption: base.tagline || base.subtitle || base.description,
              image: base.image
            }
          ]
        : [])
  };
}
