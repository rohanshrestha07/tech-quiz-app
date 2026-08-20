import { Question } from "@/lib/types";

export interface Subtopic {
  title: string;
  explanation: string;
  code?: string;
}

export interface CourseModule {
  id: string;
  number: number;
  title: string;
  description: string;
  subtopics: Subtopic[];
  questions: Question[];
}

export interface CourseDetail {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  accent: string;
  level: string;
  estimatedHours: string;
  totalSubtopics: number;
  totalQuestions: number;
  isAvailable: boolean;
  badgeText: string;
  modules: CourseModule[];
}

export interface CourseCatalogItem {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  accent: string;
  level: string;
  estimatedHours: string;
  modulesCount: number;
  isAvailable: boolean;
  badgeText: string;
}

export const COURSE_CATALOG: CourseCatalogItem[] = [
  {
    id: "python",
    title: "Python Developer Mastery",
    slug: "python",
    tagline: "From syntax & data structures to OOP and exception architecture.",
    description:
      "Master Python programming from the ground up. Complete with 6 in-depth modules, 57 subtopic lessons with code examples, and 90 module quiz questions.",
    accent: "#2E7D32",
    level: "All Levels",
    estimatedHours: "12 Hours",
    modulesCount: 6,
    isAvailable: true,
    badgeText: "Active Course",
  },
  {
    id: "javascript",
    title: "Modern JavaScript Systems",
    slug: "javascript",
    tagline: "Closures, async event loop, DOM, and ESNext patterns.",
    description:
      "Comprehensive deep dive into JavaScript engine mechanics, asynchronous programming, prototypes, and modern ECMAScript standards.",
    accent: "#F0B429",
    level: "Intermediate",
    estimatedHours: "10 Hours",
    modulesCount: 5,
    isAvailable: false,
    badgeText: "Coming Soon",
  },
  {
    id: "devops",
    title: "DevOps & Cloud Engineering",
    slug: "devops",
    tagline: "Containers, Kubernetes, CI/CD pipelines, and IaC with Terraform.",
    description:
      "Master modern infrastructure automation, Docker multi-stage builds, Kubernetes orchestration, and cloud pipeline security.",
    accent: "#0284C7",
    level: "Intermediate",
    estimatedHours: "15 Hours",
    modulesCount: 6,
    isAvailable: false,
    badgeText: "Coming Soon",
  },
  {
    id: "react",
    title: "React & Next.js Architecture",
    slug: "react",
    tagline: "Hooks, Server Components, Virtual DOM, and state patterns.",
    description:
      "Learn to architect scalable React applications, master Next.js App Router, Server Actions, hydration, and performance tuning.",
    accent: "#06B6D4",
    level: "Advanced",
    estimatedHours: "14 Hours",
    modulesCount: 6,
    isAvailable: false,
    badgeText: "Coming Soon",
  },
];
