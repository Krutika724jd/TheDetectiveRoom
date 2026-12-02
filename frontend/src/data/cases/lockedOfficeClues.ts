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
      "The audit log of the multifunction scanner inside Richard's office records a seven-page scanning session at 8:21 PM under Sophie's account. The acquisition agreement also contains seven pages. However, the scanner log does not retain the scanned document's contents or establish its identity.",
    evidence:
      "A scanning session under Sophie's account occurred while she was inside Richard's office. The matching page count makes the record relevant to the investigation, but it does not prove that the acquisition agreement was scanned or that Sophie personally initiated the session.",
    sequence: 4,
  },
 {
  id: 5,
  title: "The Acquisition Appendix",
  category: "Motive Evidence",
  description:
    "A reference copy of the acquisition agreement, retained in the legal department, contains a restructuring appendix listing departments scheduled for closure after the acquisition. HR transition records confirm that Sophie's younger brother works in one of those departments. The agreement's closing checklist also states that the original signed document must be delivered to the acquiring company by 9:00 AM the following morning before the transaction can be completed. Sophie had recently asked Richard whether affected employees would be informed before the announcement.",
  evidence:
    "Sophie had a personal reason to delay the acquisition because her brother could lose his job. Removing the original agreement could prevent the scheduled closing until a replacement was arranged. This establishes a possible motive and a reason for the theft, but does not prove that Sophie committed it.",
  sequence: 5,
},
  {
  id: 6,
  title: "The Archive Movement Record",
  category: "Documentary Evidence",
  description:
    "The records-room register shows that Sophie placed an unscheduled box labelled 'Legacy Payroll Files' in the restricted archive at 8:38 PM. Archive camera footage shows her placing a red document wallet inside the box, closing it, and applying numbered tamper-evident seal ST-1842 before placing it on the designated shelf. The archive camera continues recording, showing the sealed box remaining undisturbed until investigators arrive.",
  evidence:
    "Sophie personally placed a red document wallet inside the archive box and sealed it at 8:38 PM. The footage connects her to the wallet's concealment, while the recorded seal number and continuous camera footage provide a way to verify the box remained undisturbed.",
  sequence: 6,
},
 {
  id: 7,
  title: "The Missing Original",
  category: "Decisive Evidence",
  description:
    "With authorization, investigators open the archive box labelled 'Legacy Payroll Files'. Its tamper-evident seal, numbered ST-1842, is intact and matches the number recorded when Sophie sealed the box at 8:38 PM. Inside the red document wallet shown in the archive footage, investigators discover the original acquisition agreement. Its unique document reference and original signatures match the document recorded in Richard's custody register. Continuous archive footage confirms that the sealed box remained undisturbed until investigators recovered it.",
  evidence:
    "The original agreement was recovered from the red document wallet Sophie placed inside the archive box before sealing it. The matching seal number and continuous footage establish that the box remained undisturbed between Sophie's actions and its recovery. This directly connects Sophie to the concealment of the missing agreement.",
  sequence: 7,
},
];
