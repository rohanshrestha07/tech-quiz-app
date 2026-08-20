import { Category } from "@/lib/types";

export const categories: Category[] = [
  {
    slug: "javascript",
    name: "JavaScript",
    tagline: "Closures, async, the DOM, and the parts that bite.",
    description:
      "From var vs let to event loops and prototypes — test how well you actually know the language.",
    accent: "#F0B429",
  },
  {
    slug: "python",
    name: "Python",
    tagline: "Syntax, standard library, and idiomatic patterns.",
    description:
      "Covers data structures, comprehensions, decorators, and the gotchas that trip up interviews.",
    accent: "#2E7D32",
  },
  {
    slug: "networking",
    name: "Networking",
    tagline: "OSI layers, protocols, and how packets actually move.",
    description:
      "DNS, TCP/IP, subnetting, routing — the fundamentals every IT professional is expected to know.",
    accent: "#2454E8",
  },
  {
    slug: "linux",
    name: "Linux",
    tagline: "Shell, permissions, processes, and the filesystem.",
    description:
      "Command-line fluency, systemd, file permissions, and the tools sysadmins reach for daily.",
    accent: "#DD4814",
  },
  {
    slug: "cloud",
    name: "Cloud",
    tagline: "Compute, storage, and architecture across providers.",
    description:
      "Core cloud concepts spanning AWS, Azure, and GCP — scaling, availability, and cost trade-offs.",
    accent: "#0EA5A5",
  },
  {
    slug: "ai-ml",
    name: "AI / ML",
    tagline: "Models, training, and the math underneath.",
    description:
      "From gradient descent to overfitting and transformers — machine learning fundamentals.",
    accent: "#7C3AED",
  },
  {
    slug: "devops",
    name: "DevOps & CI/CD",
    tagline: "Containers, pipelines, orchestration, and infrastructure.",
    description:
      "Docker, Kubernetes, Git actions, Terraform, and modern continuous integration practices.",
    accent: "#0284C7",
  },
  {
    slug: "database",
    name: "SQL & Databases",
    tagline: "Queries, indexing, transactions, and schema design.",
    description:
      "Master relational SQL queries, indexing strategies, ACID compliance, and NoSQL trade-offs.",
    accent: "#D97706",
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    tagline: "Threats, cryptography, auth, and secure coding.",
    description:
      "OWASP vulnerabilities, encryption standards, JWT/OAuth, and network defense essentials.",
    accent: "#DC2626",
  },
  {
    slug: "react",
    name: "React & Next.js",
    tagline: "Hooks, state management, Virtual DOM, and rendering.",
    description:
      "Component lifecycle, custom hooks, Server Components, hydration, and modern frontend patterns.",
    accent: "#06B6D4",
  },
  {
    slug: "typescript",
    name: "TypeScript",
    tagline: "Type safety, generics, utility types, and compiler power.",
    description:
      "Deep dive into TypeScript's structural type system, union types, conditional types, and infer.",
    accent: "#2563EB",
  },
  {
    slug: "go",
    name: "Golang",
    tagline: "Concurrency, channels, pointers, and performance.",
    description:
      "Idiomatic Go, goroutines, channels, interfaces, and efficient system-level programming.",
    accent: "#059669",
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
