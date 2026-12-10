export const profile = {
  name: "Akshita Tanda",
  email: "akshithagoud2204@gmail.com",
  degree: "B.Tech · Information Technology",
  institution: "Vardhaman College of Engineering",
  cgpa: "8.3",
  introduction: "I'm Akshita — an Information Technology graduate passionate about solving meaningful problems through technology, thoughtful design, and strategic thinking.",
  resumeUrl: "",
  linkedinUrl: "",
  githubUrl: "",
};

export const projectCategories = ["All work", "Development", "AI / Technology", "Business / Management", "Research / Innovation"];
export type Project = {
  id: string; title: string; category: string; subtitle: string; description: string;
  visual: "dashboard" | "orbit" | "strategy" | "research";
  problem: string; solution: string; stack: string[]; contribution: string; outcome: string;
  githubUrl: string; demoUrl: string; sample: boolean;
};
export const projects: Project[] = [
  { id: "01", title: "Clarity", category: "Development", subtitle: "A quieter way to see the bigger picture.", description: "An illustrative dashboard concept for turning complex information into focused, actionable insights.", visual: "dashboard", problem: "Sample brief: make a complex set of information easier to understand.", solution: "Sample direction: an uncluttered dashboard with a clear hierarchy and useful summaries.", stack: [], contribution: "To be replaced with Akshita's actual contribution.", outcome: "No outcomes claimed. This is a presentation sample, not completed work.", githubUrl: "", demoUrl: "", sample: true },
  { id: "02", title: "Nexus", category: "AI / Technology", subtitle: "Exploring the space between data and possibility.", description: "An illustrative AI exploration concept, imagining a more thoughtful connection between questions and insights.", visual: "orbit", problem: "Sample brief: help people navigate information and ask better questions.", solution: "Sample direction: explore a focused, human-centred interface for AI-assisted discovery.", stack: [], contribution: "To be replaced with Akshita's actual contribution.", outcome: "No outcomes claimed. This is a presentation sample, not completed work.", githubUrl: "", demoUrl: "", sample: true },
  { id: "03", title: "Perspective", category: "Business / Management", subtitle: "From a complex challenge to a clear direction.", description: "An illustrative strategy concept for mapping a problem, aligning priorities, and planning the next step.", visual: "strategy", problem: "Sample brief: translate an open-ended business challenge into an actionable plan.", solution: "Sample direction: combine research, prioritisation, and clear communication in a strategy framework.", stack: [], contribution: "To be replaced with Akshita's actual contribution.", outcome: "No outcomes claimed. This is a presentation sample, not completed work.", githubUrl: "", demoUrl: "", sample: true },
  { id: "04", title: "Open Questions", category: "Research / Innovation", subtitle: "Good ideas begin with better questions.", description: "An illustrative research concept for connecting observations, investigating ideas, and documenting what comes next.", visual: "research", problem: "Sample brief: organise an exploratory question into a structured investigation.", solution: "Sample direction: connect research notes, questions, and potential experiments in a visual system.", stack: [], contribution: "To be replaced with Akshita's actual contribution.", outcome: "No outcomes claimed. This is a presentation sample, not completed work.", githubUrl: "", demoUrl: "", sample: true },
];
export function filterProjects(category: string) {
  return category === "All work" || !projectCategories.includes(category) ? projects : projects.filter(project => project.category === category);
}
export const expertise = [
  { id: "technical", title: "Technical", eyebrow: "THE BUILDER'S MINDSET", description: "Understanding the systems. Connecting the dots. Turning thoughtful ideas into useful digital experiences.", skills: ["Programming Languages", "Frontend Development", "Backend Development", "Databases", "AI / Machine Learning", "Developer Tools"] },
  { id: "business", title: "Business & Management", eyebrow: "THE STRATEGIC PERSPECTIVE", description: "Seeing beyond the code. Understanding the problem, aligning people, and finding a clear path from idea to execution.", skills: ["Project Management", "Strategic Thinking", "Business Analysis", "Problem Solving", "Team Collaboration", "Communication"] },
  { id: "creative", title: "Creative & Professional", eyebrow: "THE HUMAN PERSPECTIVE", description: "Asking better questions. Making space for curiosity, thoughtful experiences, and ideas that put people first.", skills: ["UI/UX Thinking", "Product Development", "Research", "Presentation", "Critical Thinking"] },
];
