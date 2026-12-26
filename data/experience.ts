export interface ExperienceItemData {
  role: string;
  company: string;
  duration: string;
  contribution: string;
  highlights: string[];
  reportLink?: string;
  reportLabel?: string;
}

export const experiences: ExperienceItemData[] = [
  {
    role: "Software Engineer Intern",
    company: "KFin Technologies Limited",
    duration: "January 2024 - June 2024",
    contribution: "Built MERN investor onboarding flows and cut SIT/UAT bug turnaround time by 55%.",
    highlights: ["MERN Onboarding", "Credit Marking", "-55% Bug Turnaround"],
  },
  {
    role: "Software Engineer",
    company: "KFin Technologies Limited",
    duration: "July 2024 - July 2026",
    contribution: "Shipped HNI financial modules handling millions of transactions and cut initial load time by 83%.",
    highlights: ["-83% Load Time", "Millions of Transactions", "HNI Platforms"],
  },
  {
    role: "SDE - Application & Integration",
    company: "Zime.ai",
    duration: "July 2026 - Present",
    contribution: "Shipped Zime Live Coach to clients, lifted CRM sync health to 99.0% across 21 CRMs, and cut queue costs by 99%.",
    highlights: ["Zime Live Coach", "99.0% Sync Health · 21 CRMs", "15,190 Deals / 1 Day", "-99% Queue Cost"],
    reportLink: "/impact",
    reportLabel: "View Q3–Q4 Impact Report",
  },
];