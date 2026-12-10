export type Project = { title: string; role: string; date: string; points: string[]; tech: string[]; demo: string; repo: string };
// Paste your links into demo and repo. Empty links show as "coming soon".
export const projects: Project[] = [
  {
    title: "Student Internship Follow-up System",
    role: "Frontend & Backend Developer, QA",
    date: "School project · 2025–2026",
    points: [
      "Built frontend and backend features for the internship follow-up system.",
      "Tested the system, fixed bugs, and wrote code to resolve issues.",
      "Collaborated with the team and documented test cases.",
    ],
    tech: ["Vue.js", "Laravel", "MySQL", "GitHub", "VS Code"], demo: "", repo: "",
  },
  {
    title: "Unique Ring E-commerce Website",
    role: "Frontend & Backend Developer, QA",
    date: "School project · 2025–2026",
    points: [
      "Built frontend and backend features for an e-commerce website.",
      "Tested website functionality and fixed bugs by writing code to resolve issues.",
      "Collaborated with the team and documented test cases.",
    ],
    tech: ["HTML", "PHP", "JavaScript", "CSS", "Bootstrap", "MySQL", "MVC", "Figma", "Jira", "GitHub", "VS Code"], demo: "", repo: "",
  },
  {
    title: "Coffee Shop Static Website",
    role: "Web Designer & Frontend Developer",
    date: "School project · 2025–2026",
    points: [
      "Built a responsive static website using HTML and CSS.",
      "Used semantic HTML, Flexbox, and Grid to create a clear page layout.",
      "Designed for cross-device compatibility with clean, maintainable code.",
    ],
    tech: ["HTML5", "CSS3", "Responsive design", "VS Code"], demo: "", repo: "",
  },
  {
    title: "Music Player System",
    role: "JavaScript Developer",
    date: "School project · 2025–2026",
    points: [
      "Built a vanilla JavaScript music player with play, pause, skip, volume, and playlist navigation.",
      "Created a dynamic interface with live song information and a real-time progress bar.",
    ],
    tech: ["JavaScript", "HTML", "CSS", "VS Code"], demo: "", repo: "",
  },
];
