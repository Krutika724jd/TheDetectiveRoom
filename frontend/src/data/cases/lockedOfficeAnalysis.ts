import type { SuspectAnalysis } from "../../types/suspectAnalysis";

export const lockedOfficeAnalysis: SuspectAnalysis[] = [
  {
    suspectId: 1,
    evidence: [
      {
        clueId: 2,
        type: "observation",
        explanation:
          "The custody register establishes when the agreement was last verified, but it does not connect Marcus to its disappearance.",
      },
      {
        clueId: 3,
        type: "observation",
        explanation:
          "The footage identifies Sophie's visit during the critical period. It does not establish whether Marcus had an opportunity at another time.",
      },
      {
        clueId: 5,
        type: "observation",
        explanation:
          "The restructuring appendix reveals the consequences of the acquisition, but no evidence connects Marcus to the missing agreement.",
      },
    ],
  },
  {
    suspectId: 2,
    evidence: [
      {
        clueId: 1,
        type: "observation",
        explanation:
          "The empty folder establishes that the original agreement was removed separately, but it does not identify who removed it.",
      },
      {
        clueId: 2,
        type: "observation",
        explanation:
          "The agreement was present at 8:10 PM. Olivia's movements during the subsequent period are not established by this record.",
      },
      {
        clueId: 5,
        type: "observation",
        explanation:
          "The acquisition appendix reveals sensitive legal and restructuring information, but it does not establish that Olivia interfered with the agreement.",
      },
    ],
  },
  {
    suspectId: 3,
    evidence: [
      {
        clueId: 2,
        type: "observation",
        explanation:
          "The custody register establishes the theft window but provides no direct connection between Daniel and the missing document.",
      },
      {
        clueId: 4,
        type: "observation",
        explanation:
          "The scanner record is associated with Sophie's account, not Daniel's. It does not establish Daniel's involvement.",
      },
      {
        clueId: 5,
        type: "observation",
        explanation:
          "The acquisition could expose sensitive financial information, but no evidence connects Daniel to the removal or concealment of the agreement.",
      },
    ],
  },
  {
    suspectId: 4,
    evidence: [
      {
        clueId: 2,
        type: "supporting",
        explanation:
          "The agreement was verified at 8:10 PM and discovered missing at 9:30 PM. This establishes the period in which Sophie had an opportunity to remove it.",
      },
      {
        clueId: 3,
        type: "supporting",
        explanation:
          "Sophie entered Richard's office at 8:16 PM and left at 8:24 PM, placing her inside during the critical period. The footage does not directly show the theft.",
      },
      {
        clueId: 4,
        type: "supporting",
        explanation:
          "A scanning session under Sophie's account occurred at 8:21 PM, with a page count matching the agreement. This supports document handling but does not independently identify the scanned pages.",
      },
      {
        clueId: 5,
        type: "supporting",
        explanation:
          "The restructuring appendix reveals that Sophie's brother could lose his position. This gives her a personal motive to delay the acquisition, although motive alone is not proof.",
      },
      {
        clueId: 6,
        type: "supporting",
        explanation:
          "Sophie placed an unplanned archive box in the restricted records room at 8:38 PM, shortly after her office visit. This creates a connection between her movements and the eventual hiding place.",
      },
      {
        clueId: 7,
        type: "supporting",
        explanation:
          "The original agreement was recovered inside the archive box Sophie placed there. Its document reference and signatures match the original custody record, while the archive access history shows nobody else accessed the box before its discovery.",
      },
    ],
  },
  {
    suspectId: 5,
    evidence: [
      {
        clueId: 2,
        type: "observation",
        explanation:
          "The custody register establishes when the agreement was last verified, but it does not connect Ethan to its disappearance.",
      },
      {
        clueId: 3,
        type: "observation",
        explanation:
          "The corridor footage documents Sophie's office visit. It does not establish whether Ethan manipulated or interfered with the security footage.",
      },
      {
        clueId: 6,
        type: "observation",
        explanation:
          "The archive movement record identifies Sophie as the person who placed the box in storage. No evidence connects Ethan to that action.",
      },
    ],
  },
];