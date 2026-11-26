export interface CaseVerdict {
  culpritId: number;
  title: string;
  summary: string;
  motive: string;
  opportunity: string;
  explanation: {
    clueId: number;
    title: string;
    detail: string;
  }[];
}