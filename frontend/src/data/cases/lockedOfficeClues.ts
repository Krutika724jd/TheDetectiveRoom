import type { Clue } from "../../types/clue";

export const lockedOfficeClues: Clue[] = [
  {
    id: 1,
    title: "The Empty Folder",
    category: "Physical Evidence",
    description:
      "At 9:30 PM, Richard discovers that the original acquisition agreement is missing from his office. The blue folder remains on his desk with its other administrative papers undisturbed.",
    evidence:
      "The original agreement was removed separately, leaving the folder and surrounding paperwork behind.",
    sequence: 1,
  },
  {
    id: 2,
    title: "The Document Custody Register",
    category: "Timeline Evidence",
    description:
      "Richard's signed register confirms that he personally verified the original acquisition agreement at 8:10 PM. The next recorded check was at 9:30 PM, when the document was reported missing.",
    evidence:
      "The agreement was present at 8:10 PM. Its disappearance must have occurred sometime after that verification.",
    sequence: 2,
  },
  {
    id: 3,
    title: "The Corridor Footage",
    category: "Security Evidence",
    description:
      "Security footage shows Sophie entering Richard's office at 8:16 PM and leaving at 8:24 PM. She carries her usual administrative papers. No other suspect is seen entering during this particular interval.",
    evidence:
      "Sophie had access to Richard's office during the period when the agreement could have disappeared. The footage does not directly show her taking anything.",
    sequence: 3,
  },
  {
    id: 4,
    title: "The Administrative Scan Record",
    category: "Digital Evidence",
    description:
      "The office scanner records a document-handling session under Sophie's account at 8:21 PM. Its job details show several pages were scanned, matching the original agreement's page count. The scan record does not identify the document itself.",
    evidence:
      "Sophie handled a document with the same page count as the agreement during the critical period, but this alone does not establish what was scanned.",
    sequence: 4,
  },
  {
    id: 5,
    title: "The Acquisition Appendix",
    category: "Motive Evidence",
    description:
      "A copy of the agreement reveals a restructuring appendix listing departments scheduled for closure after the acquisition. Sophie's younger brother works in one of those departments. She had recently asked Richard whether affected employees would be informed before the announcement.",
    evidence:
      "Sophie had a personal reason to delay the acquisition, although motive alone does not prove that she stole the agreement.",
    sequence: 5,
  },
  {
    id: 6,
    title: "The Archive Movement Record",
    category: "Documentary Evidence",
    description:
      "The records-room register shows that Sophie placed a box labelled 'Legacy Payroll Files' in the restricted archive at 8:38 PM. The box was not listed in the department's scheduled archival transfer.",
    evidence:
      "Sophie moved an unplanned archive box shortly after leaving Richard's office. The record establishes her involvement in moving the box, not what it contained.",
    sequence: 6,
  },
  {
    id: 7,
    title: "The Missing Original",
    category: "Decisive Evidence",
    description:
      "With authorization, investigators open the archive box. Beneath old payroll files, they discover the original acquisition agreement. Its unique document reference and original signatures match the custody register. Archive records confirm that Sophie placed the box there at 8:38 PM and that nobody else accessed the restricted archive before its discovery.",
    evidence:
      "The original agreement was concealed in a box Sophie moved into the archive shortly before Richard locked his office. The matching document reference and archive records connect her directly to the missing agreement.",
    sequence: 7,
  },
];