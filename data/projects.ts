import type { ImageAsset, Platform, Project } from "@/lib/types";

// Order here is the display order.
// TODO (all projects): add `year`, a `cover` image (public/images/projects/<slug>/),
// and an optional `gallery` of screenshots.
// TODO (all projects): confirm platforms — set ["ios", "android"] etc. if you
// want specific stores shown instead of "cross-platform".

const ROLE = "React Native Developer · Team project";

type Size = { width: number; height: number };
const IPHONE_PRO: Size = { width: 1206, height: 2622 };
const IPHONE_PRO_MAX: Size = { width: 1284, height: 2778 };
const APP_STORE: Size = { width: 460, height: 997 };

/** A raw app screenshot, shown inside a phone frame. */
function phoneShot(src: string, alt: string, size: Size = IPHONE_PRO): ImageAsset {
  return { src, alt, ...size };
}

/** An App Store marketing image that already includes a device mockup; shown as-is. */
function storeShot(src: string, alt: string, size: Size = APP_STORE): ImageAsset {
  return { src, alt, ...size, framed: true };
}

const ASSETS = "/images/projectsAssests";
const TECHLEAP_DIR = `${ASSETS}/TechleapAssest`;
const VIBEBRUX_DIR = `${ASSETS}/VibeBrusAssets`;
const CABI_MANAGER_DIR = `${ASSETS}/CabiManagerAssest`;
const CABI_DRIVER_DIR = `${ASSETS}/CabiDriverAssest`;
const POSITIVITY_DIR = `${ASSETS}/PostivityChallengeAssets`;
const POSITIVITY_SIZE: Size = { width: 706, height: 1536 };
const ROYAL_AGRI_DIR = `${ASSETS}/RoyalAgriAssets`;
const ANDROID_FHD: Size = { width: 1080, height: 2400 };

export const projects: Project[] = [
  {
    slug: "techleap",
    title: "TechLeap",
    tagline: "Construction and real estate operations in one app",
    summary:
      "A React Native app for iOS and Android, on phones and tablets, that brings construction and real estate operations into one platform: collaboration, cost management, procurement, CRM and document management.",
    role: ROLE,
    platforms: ["cross-platform"],
    stack: ["React Native", "React Native CLI", "TypeScript", "JavaScript", "Firebase"],
    featured: true,
    cover: phoneShot(
      `${TECHLEAP_DIR}/techleap2.png`,
      "TechLeap dashboard showing approval and task counts, a pending tasks chart and approval status breakdown",
    ),
    gallery: [
      phoneShot(`${TECHLEAP_DIR}/techleap1.png`, "TechLeap splash screen with the logo and the tagline “leap into the future”"),
      phoneShot(`${TECHLEAP_DIR}/techleap2.png`, "TechLeap dashboard with approvals, tasks, pending task chart and approval status"),
      phoneShot(`${TECHLEAP_DIR}/techleap5.png`, "TechLeap side menu with Real Estate CRM, Doc Gen, Procurement, Cost Management and construction modules"),
      phoneShot(`${TECHLEAP_DIR}/techleap6.png`, "TechLeap task management list with task status, priority and due dates"),
      phoneShot(`${TECHLEAP_DIR}/techleap7.png`, "TechLeap task filters for date range, priority, status, type and assignee"),
      phoneShot(`${TECHLEAP_DIR}/techleap3.png`, "TechLeap settings screen with profile, account setup, switch role and support options"),
      phoneShot(`${TECHLEAP_DIR}/techleap4.png`, "TechLeap account setup screen with user management, approval setup and billing"),
    ],
    links: [], // Not publicly available.
    sections: [
      {
        heading: "Overview",
        body: [
          "TechLeapMobile is a React Native app for iOS and Android, on phones and tablets, that brings construction and real estate operations into one platform. It covers construction collaboration (RFIs, submittals, inspections, NCRs), cost management (budgets, contracts, change orders, payment certificates), and procurement (requisitions, quotations, orders, invoices, supplier payments). It also includes a CRM for leads, bookings, sales and inventory, a supplier portal, document generation, and construction document management with CAD viewing and PDF annotation. Approval workflows, task and meeting management, role-based user permissions, push notifications and multi-language support tie the modules together.",
        ],
      },
      {
        heading: "My role",
        body: ["React Native Developer on TechLeap, an enterprise construction management app."],
        bullets: [
          "Built the approval workflow and delegation system",
          "Built the Cost Management module: payment applications, cost sheet, project letters and bank guarantees",
          "Built the Construction Collaboration module: design review, submittals and inspections",
          "Built responsive phone and tablet screens and reusable components",
          "Optimized API calls",
          "Maintained the app and fixed bugs",
          "Managed builds for the App Store and Google Play Store",
        ],
      },
    ],
  },
  {
    slug: "vibebrux",
    title: "VibeBrux",
    tagline: "Companion app for a BLE biofeedback wearable that helps stop teeth grinding",
    summary:
      "VibeBrux pairs over Bluetooth (BLE) with a biofeedback oral wearable to help users manage bruxism — monitoring jaw clenching and teeth grinding, tracking sessions over time, and sharing detailed data with their doctor.",
    role: ROLE,
    platforms: ["cross-platform"],
    stack: ["React Native", "React Native CLI", "TypeScript", "JavaScript", "BLE", "Firebase"],
    featured: true,
    cover: phoneShot(
      `${VIBEBRUX_DIR}/screen-1.png`,
      "VibeBrux home screen prompting the user to connect their device",
      IPHONE_PRO_MAX,
    ),
    gallery: [
      phoneShot(`${VIBEBRUX_DIR}/screen-1.png`, "VibeBrux home screen with Connect Device, Buy Device and Record Overnight Audio actions", IPHONE_PRO_MAX),
      phoneShot(`${VIBEBRUX_DIR}/screen-2.png`, "VibeBrux scanning for nearby Bluetooth devices", IPHONE_PRO_MAX),
      phoneShot(`${VIBEBRUX_DIR}/screen-3.png`, "VibeBrux profile with account, notification, microphone, units and subscription settings", IPHONE_PRO_MAX),
      storeShot(`${VIBEBRUX_DIR}/store-1.webp`, "VibeBrux App Store image: the BioFeedback Oral Wearable app showing pressure zones and session details", { width: 460, height: 996 }),
      storeShot(`${VIBEBRUX_DIR}/store-2.webp`, "VibeBrux App Store image: manage an innovative device to help you stop bruxism", { width: 460, height: 996 }),
      storeShot(`${VIBEBRUX_DIR}/store-3.webp`, "VibeBrux App Store image: monitor and manage jaw clenching and teeth grinding with a weekly chart", { width: 460, height: 996 }),
      storeShot(`${VIBEBRUX_DIR}/store-4.webp`, "VibeBrux App Store image: session history to track changes over time", { width: 460, height: 996 }),
      storeShot(`${VIBEBRUX_DIR}/store-5.webp`, "VibeBrux App Store image: detailed session data to share with your doctor", { width: 460, height: 996 }),
    ],
    links: [
      {
        label: "VibeBrux on the App Store",
        href: "https://apps.apple.com/us/app/vibebrux/id6739015919",
        kind: "app-store",
      },
    ],
    sections: [
      {
        heading: "Overview",
        body: [
          "VibeBrux is the companion app for a biofeedback oral wearable designed to help people with bruxism. It connects to the device over Bluetooth (BLE), monitors jaw clenching and teeth grinding during each session, and turns the readings into a history users can track over time and share with their doctor.",
        ],
      },
      {
        heading: "Features",
        body: [],
        bullets: [
          "Connect your device via Bluetooth",
          "Start a session with one tap",
          "End the session whenever you're ready",
          "Read and analyze session data instantly from the device",
        ],
      },
      {
        heading: "My role",
        body: [],
        bullets: [
          "Added new features",
          "Maintained the app and fixed bugs",
          "Managed builds for the App Store and Google Play",
        ],
      },
    ],
  },
  {
    slug: "cabi",
    title: "Cabi Manager & Driver Apps",
    tagline: "Dual-app system with real-time driver tracking",
    summary:
      "A taxi dispatch system with two apps: operators create jobs, assign drivers and follow trips live in Cabi Manager, while drivers accept jobs, run each trip and send their live location over Socket.IO in Cabi Driver.",
    role: ROLE,
    platforms: ["cross-platform"],
    stack: [
      "React Native",
      "React Native CLI",
      "TypeScript",
      "JavaScript",
      "Redux",
      "Socket.IO",
      "Firebase",
    ],
    featured: true,
    cover: phoneShot(
      `${CABI_MANAGER_DIR}/screen-2.png`,
      "Cabi Manager login screen with the Cabi logo",
      IPHONE_PRO_MAX,
    ),
    gallery: [
      // Cabi Manager
      phoneShot(`${CABI_MANAGER_DIR}/screen-1.png`, "Cabi Manager splash screen with the taxi logo", IPHONE_PRO_MAX),
      phoneShot(`${CABI_MANAGER_DIR}/screen-2.png`, "Cabi Manager login screen", IPHONE_PRO_MAX),
      storeShot(`${CABI_MANAGER_DIR}/store-1.webp`, "Cabi Manager dashboard with live and completed job counts and pending jobs"),
      storeShot(`${CABI_MANAGER_DIR}/store-3.webp`, "Cabi Manager jobs list filtered by status, with fares, passengers and assigned drivers"),
      storeShot(`${CABI_MANAGER_DIR}/store-4.webp`, "Cabi Manager dashboard showing live jobs"),
      storeShot(`${CABI_MANAGER_DIR}/store-5.webp`, "Cabi Manager drivers list with an Add Driver button"),
      storeShot(`${CABI_MANAGER_DIR}/store-2.webp`, "Cabi Manager driver profile with personal, credentials, licence and car details"),
      // Cabi Driver
      phoneShot(`${CABI_DRIVER_DIR}/screen-2.png`, "Cabi Driver login screen", IPHONE_PRO_MAX),
      storeShot(`${CABI_DRIVER_DIR}/store-4.webp`, "Cabi Driver dashboard with earnings and upcoming jobs"),
      storeShot(`${CABI_DRIVER_DIR}/store-1.webp`, "Cabi Driver jobs list with live and assigned jobs"),
      storeShot(`${CABI_DRIVER_DIR}/store-3.webp`, "Cabi Driver job overview with pickup and drop-off route and a Start the job button"),
      storeShot(`${CABI_DRIVER_DIR}/store-2.webp`, "Cabi Driver live map navigation heading toward the pickup"),
      storeShot(`${CABI_DRIVER_DIR}/store-5.webp`, "Cabi Driver account screen with profile, earnings and settings"),
    ],
    links: [
      {
        label: "Cabi Manager on the App Store",
        href: "https://apps.apple.com/pk/app/cabi-manager/id6748346684",
        kind: "app-store",
      },
      {
        label: "Cabi Driver on the App Store",
        href: "https://apps.apple.com/pk/app/cabi-driver-app/id6748346577",
        kind: "app-store",
      },
    ],
    sections: [
      {
        heading: "Overview",
        body: [
          "Maintained and enhanced a dual-platform application system featuring separate manager and driver interfaces.",
          "Cabi Manager is the dispatch app for taxi company operators: the office uses it to create jobs, assign drivers, follow trips and handle payments. Cabi Driver is the companion app (Android and iOS) for the drivers, who accept jobs, complete trips and track their earnings.",
        ],
      },
      {
        heading: "Cabi Manager: job dispatch and live tracking",
        body: ["Everything in the manager app supports one flow, from creating a job to closing it."],
        bullets: [
          "Create a job: pickup and drop-off stops, passenger and luggage details, vehicle type, job fare, driver fare and payment method (cash, account or card)",
          "Assign a driver: pick an internal or external driver, with a warning if an internal driver's vehicle type doesn't match the job",
          "Driver accepts: the job shows as Waiting Approval until the driver accepts, then becomes Assigned",
          "Track the trip: while the job is Live, the driver's position updates on a map in real time, and a timeline shows each step (heading to pickup, passenger picked up, dropped off)",
          "Close the job: it ends as Completed, Cancelled or Passenger No Show, with driver notes and photos",
        ],
      },
      {
        heading: "Cabi Driver: live job management",
        body: [
          "The driver app guides the driver through each job from request to completion, while sending their live location to the server.",
        ],
        bullets: [
          "New request: a push notification lets the driver accept or decline the job",
          "Start the job: the driver swipes to start and the job becomes Live (location permission required)",
          "At each stop: swipe through Heading toward → Reached → Picked / Dropped, across multiple pickups and drop-offs",
          "Finish: the driver adds remarks (required) and photos (optional), and the job is marked Completed",
        ],
      },
      {
        heading: "Driver app features",
        body: [],
        bullets: [
          "Live tracking: GPS location is sent over a socket connection during the trip, including when the app is in the background",
          "Arrival check: if the company enables it, the driver can only swipe Reached within a set distance of the stop",
          "Waiting timer and No Show: a countdown starts at pickup; when it ends, the driver can mark a No Show with a required note and optional photos",
          "Navigation: directions open in Google Maps, Waze or the phone's own maps app",
          "Passenger contact: call, text or WhatsApp the passenger",
          "Passenger name banner: the passenger's name fills the screen in landscape, for example for airport pickups",
        ],
      },
      {
        heading: "My role",
        body: [],
        bullets: [
          "Implemented real-time communication and live driver tracking using Socket.IO",
          "Integrated multiple APIs with Redux state management",
          "Configured Firebase Cloud Messaging for push notifications",
          "Optimized app performance in an agile team for a scalable, seamless user experience",
          "Added new features, maintained the apps and fixed bugs",
        ],
      },
    ],
  },
  {
    slug: "positivity-challenge",
    title: "Positivity Challenge App",
    tagline: "Legacy app upgraded from React Native 0.66 to 0.82.1",
    summary:
      "Upgraded a legacy React Native application from version 0.66 to 0.82.1, modernizing dependencies and replacing deprecated libraries.",
    role: ROLE,
    platforms: ["cross-platform"],
    stack: ["React Native"], // TODO: add other libraries/tools used (TypeScript? Firebase?)
    featured: true,
    cover: phoneShot(
      `${POSITIVITY_DIR}/screen-5.jpeg`,
      "Positivity Challenge feed featuring a 30 Day Self Love Challenge post",
      POSITIVITY_SIZE,
    ),
    gallery: [
      phoneShot(`${POSITIVITY_DIR}/screen-2.jpeg`, "Positivity Challenge splash screen with the app logo", POSITIVITY_SIZE),
      phoneShot(`${POSITIVITY_DIR}/screen-6.jpeg`, "Positivity Challenge home screen with trending challenges and a What's New feed", POSITIVITY_SIZE),
      phoneShot(`${POSITIVITY_DIR}/screen-4.jpeg`, "Positivity Challenge categories such as Reading, Cooking, Mental Health, Health and Work", POSITIVITY_SIZE),
      phoneShot(`${POSITIVITY_DIR}/screen-5.jpeg`, "Positivity Challenge feed with challenge posts, likes, comments and sharing", POSITIVITY_SIZE),
      phoneShot(`${POSITIVITY_DIR}/screen-3.jpeg`, "Positivity Challenge profile with accepted, completed and favourite counts and a completion rate chart", POSITIVITY_SIZE),
      phoneShot(`${POSITIVITY_DIR}/screen-1.jpeg`, "Positivity Challenge settings with account, support and about options", POSITIVITY_SIZE),
    ],
    links: [], // Not publicly available.
    sections: [
      {
        heading: "Overview",
        body: [
          // TODO: add 1 sentence on what the app itself does for users.
          "Successfully upgraded a legacy React Native application from version 0.66 to 0.82.1. Modernized dependencies, replaced deprecated libraries, and resolved compatibility issues.",
          // TODO: your original text ended with "Ensured cross-platform…" — finish this sentence.
        ],
      },
      {
        heading: "My role",
        body: [],
        bullets: [
          "Led the React Native version upgrade and legacy code modernization",
          "Added new features",
          "Maintained the app and fixed bugs",
          "Managed builds for the App Store and Google Play",
        ],
      },
    ],
  },
  {
    slug: "royal-agri",
    title: "Royal Agri",
    tagline: "Multilingual Urdu/English app with real-time chat",
    summary:
      "A multilingual React Native app supporting Urdu and English, with real-time chat, weather and Google Maps integrations, and push notifications.",
    role: ROLE,
    platforms: ["cross-platform"],
    stack: ["React Native", "Redux", "Socket.IO", "Firebase", "i18next", "Google Maps"],
    featured: true,
    cover: phoneShot(
      `${ROYAL_AGRI_DIR}/screen-6.jpg`,
      "Royal Agri home screen with local weather, featured products and services",
      ANDROID_FHD,
    ),
    gallery: [
      phoneShot(`${ROYAL_AGRI_DIR}/screen-1.jpg`, "Royal Agri onboarding screen in Urdu introducing buying and selling farm supplies", ANDROID_FHD),
      phoneShot(`${ROYAL_AGRI_DIR}/screen-2.jpg`, "Royal Agri onboarding screen in Urdu offering direct advice from agriculture experts", ANDROID_FHD),
      phoneShot(`${ROYAL_AGRI_DIR}/screen-5.jpg`, "Royal Agri mobile number login with mobile network selection, in Urdu", ANDROID_FHD),
      phoneShot(`${ROYAL_AGRI_DIR}/screen-6.jpg`, "Royal Agri home screen with weather, Add Farm, featured products and services", ANDROID_FHD),
      phoneShot(`${ROYAL_AGRI_DIR}/screen-7.jpg`, "Royal Agri side menu with orders, complaints, market rates, knowledge bank, subsidies, irrigation and solar", ANDROID_FHD),
      phoneShot(`${ROYAL_AGRI_DIR}/screen-10.jpg`, "Royal Agri agricultural shopping categories: irrigation, solar, pumps, spray, fertilizers, tools and seeds", ANDROID_FHD),
      phoneShot(`${ROYAL_AGRI_DIR}/screen-9.jpg`, "Royal Agri solar energy calculator with the advantages of solar power", ANDROID_FHD),
      phoneShot(`${ROYAL_AGRI_DIR}/screen-8.jpg`, "Royal Agri profile with farms, favourite products and an Urdu/English language switch", ANDROID_FHD),
    ],
    links: [
      {
        label: "Royal Agri on Google Play",
        href: "https://play.google.com/store/apps/details?id=com.royal.irrigation",
        kind: "play-store",
      },
    ],
    sections: [
      {
        heading: "Overview",
        body: [
          "Royal Agri is an app for farmers: they can buy farm supplies, get advice from agriculture experts, manage their farms and follow the weather, all in one place.",
          "Multilingual React Native application supporting Urdu and English using the i18next internationalization framework.",
        ],
      },
      {
        heading: "Main features",
        body: [],
        bullets: [
          "Login and registration: phone number with OTP, language choice (Urdu or English) and farm selection",
          "Home dashboard: featured products, farm shortcuts and detailed weather",
          "Solar calculator: a 3-step solar system estimate for a house or for farm irrigation",
          "Advisory chat: real-time chat with advisors by topic, including audio messages",
          "Shop: categories, product details, cart, checkout, order history and favourites",
          "My farms: add, edit and delete farms, and mark field boundaries on a map",
          "Knowledge bank: crop information as articles, audio and video",
          "Subsidies: apply for subsidies and view submitted applications",
          "Complaints: register complaints and track them",
          "Notifications: push alerts for products, chat, complaints and weather that open the relevant screen",
          "Profile: view and edit personal details",
          "Other: market rates, terms of use, privacy policy, share app and rate us",
        ],
      },
      {
        heading: "My role",
        body: [],
        bullets: [
          "Implemented real-time chat using Socket.IO",
          "Integrated third-party APIs including Weather and Google Maps",
          "Used Redux for state management",
          "Configured Firebase Cloud Messaging for push notifications and user engagement",
          "Added new features, maintained the app and fixed bugs",
        ],
      },
    ],
  },
];

// ---- UI copy for the Projects section and detail pages ----

/** Filter buttons above the project list. */
export const projectFilters = [
  { id: "all", label: "All" },
  { id: "mobile", label: "Mobile" },
  { id: "web", label: "Web" },
] as const;

export const platformLabels: Record<Platform, string> = {
  web: "Web",
  ios: "iOS",
  android: "Android",
  "cross-platform": "iOS & Android",
};

export const projectLabels = {
  featured: "Featured",
  viewDetails: "View details",
  backToProjects: "All projects",
  role: "Role",
  year: "Year",
  platforms: "Platforms",
  highlights: "Highlights",
  stack: "Tech stack",
  gallery: "Screenshots",
  previous: "Previous project",
  next: "Next project",
  filterLabel: "Filter projects by category",
  filterResults: "Showing {count} projects",
};
