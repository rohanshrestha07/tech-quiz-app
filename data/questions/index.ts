import { QuestionBank } from "@/lib/types";
import { javascript } from "./javascript";
import { python } from "./python";
import { networking } from "./networking";
import { linux } from "./linux";
import { cloud } from "./cloud";
import { aiMl } from "./ai-ml";

export const questionBanks: Record<string, QuestionBank> = {
  javascript,
  python,
  networking,
  linux,
  cloud,
  "ai-ml": aiMl,
};

export function getQuestionBank(slug: string): QuestionBank | undefined {
  return questionBanks[slug];
}
