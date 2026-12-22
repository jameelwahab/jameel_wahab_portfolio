import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Jameel Wahab",
  nav: [
    { label: "About", href: "/#about" },
    { label: "Projects", href: "/#projects" },
    { label: "Skills", href: "/#skills" },
    { label: "Experience", href: "/#experience" },
    { label: "Contact", href: "/#contact" },
  ],
  hero: {
    primaryCta: { label: "View Projects", href: "/#projects" },
    resumeLabel: "Resume",
  },
  photo: { src: "/images/profile.jpeg", alt: "Portrait of Jameel Wahab" },
  contact: {
    intro:
      "Have a project in mind, a role to fill, or just want to say hi? Send me a message and I'll get back to you as soon as I can.",
    emailLabel: "Or email me directly",
    fields: { name: "Name", email: "Email", message: "Message" },
    placeholders: {
      name: "Your name",
      email: "you@example.com",
      message: "Tell me a bit about your project or role…",
    },
    submit: "Send message",
    sending: "Sending…",
    success: {
      title: "Message sent",
      body: "Thanks for reaching out — I'll reply to your email soon.",
      again: "Send another message",
    },
    error: "Something went wrong sending your message. Please try again, or email me directly.",
    fallback: {
      body: "The contact form isn't available right now — email me and I'll get back to you soon.",
      button: "Email me",
    },
  },
  notFound: {
    code: "404",
    title: "Page not found",
    body: "The page you're looking for doesn't exist or has moved. Let's get you back on track.",
    homeLabel: "Back to home",
    projectsLabel: "View projects",
  },
  title: "React Native Developer",
  // TODO: draft based on your bio — rewrite in your own words if you like.
  tagline:
    "I build cross-platform mobile apps for Android and iOS — from BLE device integrations to real-time features.",
  bio: [
    "I am a React Native Developer with 2 years of professional experience building cross-platform mobile applications for Android and iOS. I have hands-on experience with React Native CLI, Redux Toolkit, Firebase, REST APIs, Socket.IO, BLE integrations, and third-party services.",
    "I am passionate about building scalable mobile solutions, learning new technologies, and continuously improving my development skills.",
  ],
  location: "Sahiwal, Pakistan",
  email: "wahabJameel64@gmail.com",
  resumeUrl: "/resume/Jameel_Wahab_React_Native_Resume.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/jameelwahab", icon: "github" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/jameelwahab",
      icon: "linkedin",
    },
    { label: "Email", href: "mailto:wahabJameel64@gmail.com", icon: "email" },
  ],
  // Canonical site URL for SEO (sitemap, Open Graph, canonical links).
  // Leave empty to auto-detect on Vercel; set it once you have a custom domain,
  // e.g. "https://jameelwahab.dev".
  url: "",
  seo: {
    description:
      "Jameel Wahab is a React Native developer building cross-platform iOS and Android apps with TypeScript, Redux, Firebase, Socket.IO and Bluetooth (BLE) integrations.",
    keywords: [
      "Jameel Wahab",
      "React Native Developer",
      "Mobile App Developer",
      "iOS",
      "Android",
      "TypeScript",
      "Redux Toolkit",
      "Firebase",
      "Socket.IO",
      "BLE",
      "Pakistan",
    ],
  },
};
