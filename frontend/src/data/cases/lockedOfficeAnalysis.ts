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
        type: "observation",
        explanation:
          "The scanner records a seven-page session under Sophie's account during her office visit. This is consistent with document handling, but neither the document's identity nor the person who initiated the scan is established.",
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
          "Archive footage shows Sophie placing a red document wallet inside an unscheduled box and sealing it with ST-1842. This directly connects her to concealing an item in the archive, although the wallet's contents are not yet established.",
      },
      {
        clueId: 7,
        type: "supporting",
        explanation:
          "Investigators recovered the original acquisition agreement from the red wallet Sophie placed inside the box. Its seal was intact, and continuous footage showed the box remained undisturbed until recovery. This directly connects Sophie to the concealment of the missing agreement.",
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
          "Archive footage shows Sophie placing the red document wallet inside the box and sealing it. The footage does not connect Ethan to the wallet or its concealment.",
      },
    ],
  },
];
