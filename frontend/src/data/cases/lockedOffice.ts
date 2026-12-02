import type { Suspect } from "../../types/suspect";

export const lockedOfficeSuspects: Suspect[] = [
  {
    id: 1,
    name: "Marcus Reed",
    role: "Chief Executive Officer",
    description:
      "Marcus negotiated the acquisition alongside Richard. He fears losing control of the company after the deal is completed.",
    motive:
      "He wants to prevent the acquisition and retain his position as CEO.",
    alibi:
      "Claims he was reviewing financial projections in the conference room from 8:00 PM until approximately 8:40 PM.",
  },
  {
    id: 2,
    name: "Olivia Chen",
    role: "Legal Counsel",
    description:
      "Olivia prepared and reviewed the legal documents for the acquisition. She knows the agreement's most sensitive clauses.",
    motive:
      "A clause in the acquisition agreement could expose a legal mistake she previously made.",
    alibi:
      "Claims she was reviewing acquisition contracts in the legal department between 8:00 PM and 8:45 PM.",
  },
  {
    id: 3,
    name: "Daniel Price",
    role: "Chief Financial Officer",
    description:
      "Daniel manages the company's financial records and reviewed the acquisition valuation.",
    motive:
      "The acquisition could expose financial irregularities connected to his department.",
    alibi:
      "Claims he was preparing financial reports in his office from 8:00 PM until 8:45 PM.",
  },
  {
    id: 4,
    name: "Sophie Grant",
    role: "Executive Assistant",
    description:
      "Sophie manages Richard's appointments, confidential correspondence and office documents. She regularly handles files on his behalf.",
    motive:
      "She fears the acquisition will result in layoffs, including her younger brother's position in a department scheduled for closure.",
    alibi:
      "Admits visiting Richard's office between 8:16 PM and 8:24 PM, claiming she delivered revised meeting paperwork before returning to the administration department.",
  },
  {
    id: 5,
    name: "Ethan Cole",
    role: "IT and Security Manager",
    description:
      "Ethan maintains the building's access-control system, security cameras and electronic door locks.",
    motive:
      "The acquisition could lead to an investigation of unusual security access records.",
    alibi:
      "Claims he was investigating a security system issue on another floor between 8:10 PM and 8:40 PM.",
  },
];