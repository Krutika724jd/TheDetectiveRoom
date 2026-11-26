export interface SuspectClueAnalysis {
  clueId: number;
  type: "supporting" | "contradicting" | "observation";
  explanation: string;
}

export interface SuspectAnalysis {
  suspectId: number;
  evidence: SuspectClueAnalysis[];
}