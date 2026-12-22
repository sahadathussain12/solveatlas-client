// Example data only. Real problems and solutions come from the database.
// Every example is labelled "Example" so nobody thinks it is real.
import type { Category, Problem, Solution } from "./types";

export const categories: Category[] = [
  { name: "Technology", icon: "💻", desc: "Computer, mobile, hardware" },
  { name: "Software", icon: "🧩", desc: "Apps, website, bugs" },
  { name: "Internet", icon: "🌐", desc: "Connection, Wi-Fi, online" },
  { name: "Education", icon: "📚", desc: "Study, career, skills" },
  { name: "Home", icon: "🏠", desc: "Repair, electricity, plumbing" },
  { name: "Business", icon: "💼", desc: "Marketing, customers" },
  { name: "Daily Life", icon: "🌿", desc: "Everyday tasks" },
  { name: "Travel", icon: "✈️", desc: "Booking, transport" },
];

export const exampleProblems: Problem[] = [
  {
    _id: "example-1",
    title: "Example: My laptop Wi-Fi disconnects every few minutes",
    description:
      "My laptop connects to Wi-Fi, then disconnects after a few minutes. Other phones in the house stay connected. I already restarted the router.",
    category: "Internet",
    country: "Bangladesh",
    status: "Open",
    tags: ["wifi", "laptop"],
    attemptedSolutions: "Restarted the router and the laptop.",
    helpfulVotes: 0,
    solutionCount: 1,
    example: true,
  },
  {
    _id: "example-2",
    title: "Example: Website login page shows Internal Server Error",
    description:
      "The homepage opens fine, but the login page shows Internal Server Error. It started after deployment. What should I check first?",
    category: "Software",
    country: "India",
    status: "Open",
    tags: ["nextjs", "login", "deployment"],
    attemptedSolutions: "Checked that the homepage loads.",
    helpfulVotes: 0,
    solutionCount: 1,
    example: true,
  },
  {
    _id: "example-3",
    title: "Example: Phone battery drains very fast after update",
    description:
      "After the last system update, my phone battery finishes in half a day even when I do not use it much.",
    category: "Technology",
    country: "Pakistan",
    status: "Open",
    tags: ["phone", "battery"],
    attemptedSolutions: "Closed background apps.",
    helpfulVotes: 0,
    solutionCount: 0,
    example: true,
  },
];

export const exampleSolutions: Solution[] = [
  {
    _id: "example-s1",
    problemId: "example-1",
    description:
      "Example solution: Forget the Wi-Fi network on the laptop, restart the laptop, then connect again. If it still drops, update the Wi-Fi driver from the laptop maker website.",
    steps: "1. Forget network\n2. Restart laptop\n3. Connect again\n4. Update Wi-Fi driver if needed",
    estimatedTime: "15 minutes",
    estimatedCost: "Free",
    verificationStatus: "proposed",
    helpfulVotes: 0,
    example: true,
  },
  {
    _id: "example-s2",
    problemId: "example-2",
    description:
      "Example solution: Check the server logs first, then check environment variables on the hosting site. A missing database or auth variable often breaks only the login page.",
    steps: "1. Open hosting logs\n2. Check env variable names\n3. Redeploy\n4. Test login again",
    estimatedTime: "30 minutes",
    estimatedCost: "Free",
    verificationStatus: "proposed",
    helpfulVotes: 0,
    example: true,
  },
];

// Example content in the chosen language (text lives in lib/i18n.tsx).
import type { Translation } from "./i18n";

export function localizedExampleProblems(t: Translation): Problem[] {
  return exampleProblems.map((p, i) => ({
    ...p,
    title: t.examples.problems[i].title,
    description: t.examples.problems[i].description,
    attemptedSolutions: t.examples.problems[i].attempted,
    country: t.examples.problems[i].country,
  }));
}

export function localizedExampleSolutions(t: Translation): Solution[] {
  return exampleSolutions.map((s, i) => ({
    ...s,
    description: t.examples.solutions[i].description,
    steps: t.examples.solutions[i].steps,
    estimatedTime: t.examples.solutions[i].time,
    estimatedCost: t.examples.solutions[i].cost,
  }));
}
