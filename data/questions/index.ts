import { QuestionBank } from "@/lib/types";
import { javascript } from "./javascript";
import { python } from "./python";
import { networking } from "./networking";
import { linux } from "./linux";
import { cloud } from "./cloud";
import { aiMl } from "./ai-ml";
import { devops } from "./devops";
import { database } from "./database";
import { cybersecurity } from "./cybersecurity";
import { react } from "./react";
import { typescript } from "./typescript";
import { go } from "./go";

export const questionBanks: Record<string, QuestionBank> = {
  javascript,
  python,
  networking,
  linux,
  cloud,
  "ai-ml": aiMl,
  devops,
  database,
  cybersecurity,
  react,
  typescript,
  go,
};

export function getQuestionBank(slug: string): QuestionBank | undefined {
  return questionBanks[slug];
}
