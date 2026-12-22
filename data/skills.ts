import type { Skill, SkillCategory } from "@/lib/types";
import type { IconName } from "@/components/ui/Icon";

/** Display order, labels and heading icons for the Skills section. */
export const skillCategories: { id: SkillCategory; label: string; icon: IconName }[] = [
  { id: "mobile", label: "Mobile", icon: "phone" },
  { id: "frontend", label: "Frontend", icon: "code" },
  { id: "backend", label: "Backend", icon: "server" },
  { id: "tools", label: "Tools", icon: "terminal" },
];

export const skills: Skill[] = [
  // Mobile
  { name: "React Native CLI", category: "mobile" },
  { name: "React Native (Expo)", category: "mobile" },
  { name: "Branch.io", category: "mobile" },

  // Frontend
  { name: "JavaScript", category: "frontend" },
  { name: "TypeScript", category: "frontend" },

  // Backend
  { name: "Firebase", category: "backend" },
  { name: "Socket.IO", category: "backend" },
  { name: "Node.js", category: "backend" },
  { name: "Express.js", category: "backend" },
  { name: "MongoDB", category: "backend" },

  // Tools
  // TODO: add tools (e.g. Git, Xcode, Android Studio, TestFlight, App Store Connect).
  // An empty category is hidden until it has entries.
];
