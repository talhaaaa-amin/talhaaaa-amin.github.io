export type ProjectPreviewVariant = "legal" | "fitmate" | "beetwin";

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  status: string;
  vercelUrl: string | null;
  demoUrl: string | null;
  repoUrl: string | null;
  highlights: string[];
  stack: string[];
  previewVariant: ProjectPreviewVariant;
  note?: string;
};

export const projects: Project[] = [
  {
    id: "legalmind",
    title: "LegalMind",
    category: "Applied AI · RAG workspace",
    description:
      "A legal-document workspace for PDF ingestion, semantic retrieval, and answers grounded in source passages.",
    status: "Vercel demo available",
    vercelUrl: "https://legalmindwebproj.vercel.app/",
    demoUrl: "https://legalmindwebproj.vercel.app/",
    repoUrl: null,
    highlights: [
      "Built a React/TypeScript web app and Express API connected to a Python retrieval service.",
      "Added semantic retrieval with Qdrant and Ollama embeddings, including owner- and case-scoped results.",
      "Preserved physical-page citations so users can inspect retrieved source passages.",
    ],
    stack: ["React", "TypeScript", "Express", "Python", "Qdrant", "Ollama"],
    previewVariant: "legal",
    note:
      "The public Vercel deployment opens a demo login. The development repository and real case documents remain private.",
  },
  {
    id: "ai-fitmate",
    title: "AI FitMate",
    category: "Computer vision · coaching",
    description:
      "A mobile fitness-coaching prototype that analyses exercise movement from pose landmarks and provides form feedback.",
    status: "Public web preview · GitHub Pages",
    vercelUrl: null,
    demoUrl: "https://talhaaaa-amin.github.io/FYP_AI_FIT_MATE/",
    repoUrl: "https://github.com/talhaaaa-amin/FYP_AI_FIT_MATE",
    highlights: [
      "Built a Flutter interface for guided workouts and exercise-specific repetition tracking.",
      "Applied pose-estimation landmarks to movement analysis and coaching feedback.",
      "Published a browser preview; camera and backend capabilities may require compatible runtime support.",
    ],
    stack: ["Flutter", "Google ML Kit", "Computer Vision"],
    previewVariant: "fitmate",
    note:
      "The current public preview is hosted on GitHub Pages, not Vercel. Native camera and backend features may not be available in the browser demo.",
  },
  {
    id: "beetwin",
    title: "BeeTwin",
    category: "Predictive monitoring · IoT",
    description:
      "A digital-twin beehive concept combining a 3D hive model, sensor-oriented inputs, and predictive risk analysis.",
    status: "Prototype · live demo not published",
    vercelUrl: null,
    demoUrl: null,
    repoUrl: null,
    highlights: [
      "Explored a hive-monitoring dashboard with sensor readings and environmental risk indicators.",
      "Prototyped prediction workflows with Random Forest and XGBoost; some sensor values were simulated.",
      "Designed the concept around a Flutter interface and a custom 3D hive asset.",
    ],
    stack: ["Flutter", "Python", "Random Forest", "XGBoost", "Blender"],
    previewVariant: "beetwin",
    note:
      "A public deployment and source repository have not been verified yet. The preview here is an illustrative case-study visual, not a live system.",
  },
];

if (import.meta.env.DEV) {
  for (const project of projects) {
    for (const [field, url] of Object.entries({
      vercelUrl: project.vercelUrl,
      demoUrl: project.demoUrl,
      repoUrl: project.repoUrl,
    })) {
      if (url?.includes("REPLACE_WITH_")) {
        console.warn(
          `[portfolio] ${project.title}.${field} still contains a placeholder URL.`,
        );
      }
    }

    if (!project.vercelUrl) {
      console.warn(
        `[portfolio] ${project.title} has no verified Vercel deployment URL.`,
      );
    }
  }
}
