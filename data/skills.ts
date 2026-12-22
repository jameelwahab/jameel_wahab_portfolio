import type { Skill, SkillCategory } from "@/lib/types";
import type { IconName } from "@/components/ui/Icon";

/** Display order, labels and heading icons for the Skills section. */
export const skillCategories: { id: SkillCategory; label: string; icon: IconName }[] = [
  { id: "mobile", label: "Mobile", icon: "phone" },
  { id: "frontend", label: "Frontend", icon: "code" },
  { id: "backend", label: "Backend", icon: "server" },
  { id: "tools", label: "Development Tools", icon: "terminal" },
  { id: "additional", label: "Additional Skills", icon: "layers" },
];

export const skills: Skill[] = [
  // Mobile
  { name: "React Native CLI", category: "mobile" },
  { name: "React Native (Expo)", category: "mobile" },
  { name: "Push Notifications", category: "mobile" },
  { name: "Branch.io", category: "mobile" },
  { name: "Socket.io", category: "mobile" },



  // Frontend
  { name: "JavaScript", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "React.js", category: "frontend" },
  { name: "React Hooks", category: "frontend" },
  { name: "HTML5", category: "frontend" },
  { name: "CSS3", category: "frontend" },


  // Backend
  { name: "Firebase", category: "backend" },
  { name: "Socket.IO", category: "backend" },
  { name: "Node.js", category: "backend" },
  { name: "Express.js", category: "backend" },
  { name: "MongoDB", category: "backend" },

  // Development Tools
  { name: "Xcode", category: "tools" },
  { name: "Android Studio", category: "tools" },
  { name: "VS Code", category: "tools" },
  { name: "Git/GitHub", category: "tools" },
  { name: "Postman", category: "tools" },
  { name: "Swagger", category: "tools" },
  { name: "GitHub Copilot", category: "tools" },

  // Additional Skills
  { name: "Stripe Integration", category: "additional" },
  { name: "RESTful API Design", category: "additional" },
  { name: "Agile Development", category: "additional" },
  { name: "State Management", category: "additional" },
  { name: "Cross-platform Development", category: "additional" },
];
