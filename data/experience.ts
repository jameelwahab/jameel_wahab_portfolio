import type { Experience } from "@/lib/types";

// Most recent first. Dates are "YYYY-MM"; end: null means Present.
// TODO (all roles): add `location` (e.g. "Remote" or a city) and optional `companyUrl`.

export const experience: Experience[] = [
  {
    company: "HexaSynergy",
    role: "Mobile Application Developer",
    start: "2026-10",
    end: null,
    highlights: [
      // TODO: add 2–4 bullets on what you're working on here.
    ],
  },
  {
    company: "TECHBUCKS",
    role: "Mobile Application Developer",
    start: "2026-03",
    end: "2026-09",
    highlights: [
      "Managed iOS application deployment via TestFlight and the Apple App Store",
      "Ensured smooth beta testing and production release processes",
      "Coordinated with QA teams for quality assurance and user acceptance testing",
    ],
  },
  {
    company: "MetaLogix Tech",
    role: "Mobile Application Developer",
    start: "2024-10",
    end: "2026-03",
    highlights: [
      "Delivered and maintained high-performance Android and iOS applications using React Native",
      "Integrated REST APIs and real-time features to enhance user experience and app functionality",
      "Added new features, fixed critical bugs, and optimized application performance",
      "Managed build processes and application deployment across multiple platforms",
    ],
  },
];

export const experienceLabels = {
  present: "Present",
};
