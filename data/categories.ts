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
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
