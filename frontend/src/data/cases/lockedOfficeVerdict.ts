import type { CaseVerdict } from "../../types/caseVerdict";

export const lockedOfficeVerdict: CaseVerdict = {
  culpritId: 4,
  title: "The Truth Behind the Locked Office",
  summary:
    "Sophie Grant stole the original acquisition agreement before Richard locked his office. She concealed it inside an archive box in the administration records room, creating the illusion that someone had somehow stolen it from a locked office.",
  motive:
    "Sophie feared that the acquisition would result in layoffs, including her younger brother's position in a department scheduled for closure. She wanted to delay the agreement long enough for employees to learn about the planned restructuring.",
  opportunity:
    "Sophie had legitimate access to Richard's office as his executive assistant. She entered at 8:16 PM, during the period after the agreement was last verified at 8:10 PM and before Richard locked the office at 8:45 PM.",
  explanation: [
    {
      clueId: 1,
      title: "The Empty Folder",
      detail:
        "The original agreement was missing while the blue folder and other administrative papers remained. This suggests that someone deliberately removed the document rather than taking the entire folder.",
    },
    {
      clueId: 2,
      title: "The Document Custody Register",
      detail:
        "Richard verified the original agreement at 8:10 PM. This proves that it was present before Sophie's office visit and establishes the period in which it disappeared.",
    },
    {
      clueId: 3,
      title: "The Corridor Footage",
      detail:
        "Sophie entered Richard's office at 8:16 PM and left at 8:24 PM. This places her inside the office during the critical period, although the footage does not directly show the theft.",
    },
    {
      clueId: 4,
      title: "The Administrative Scan Record",
      detail:
        "A scanning session under Sophie's account occurred at 8:21 PM, with a page count matching the agreement. This supports the conclusion that she handled the document during her visit.",
    },
    {
      clueId: 5,
      title: "The Acquisition Appendix",
      detail:
        "The restructuring appendix reveals that Sophie's younger brother could lose his position after the acquisition. This explains why she might want to delay the deal, although motive alone cannot establish guilt.",
    },
    {
      clueId: 6,
      title: "The Archive Movement Record",
      detail:
        "At 8:38 PM, Sophie placed an unplanned archive box in the restricted records room. This connects her movements to the location where the missing agreement was eventually discovered.",
    },
    {
      clueId: 7,
      title: "The Missing Original",
      detail:
        "Investigators recovered the original acquisition agreement inside the archive box Sophie had placed there. Its unique document reference and signatures matched the custody register. The archive access history showed no other access before discovery, completing the evidence chain against Sophie.",
    },
  ],
};