import type { CaseVerdict } from "../../types/caseVerdict";

export const lockedOfficeVerdict: CaseVerdict = {
  culpritId: 4,
  title: "The Truth Behind the Locked Office",
  summary:
    "Sophie Grant stole the original acquisition agreement before Richard locked his office. She concealed it inside an archive box in the administration records room, creating the illusion that someone had somehow stolen it from a locked office.",
  motive:
    "Sophie feared that the acquisition would result in her younger brother losing his job because his department was scheduled for closure. The original signed agreement was required for the transaction's scheduled completion at 9:00 AM the following morning. By removing it, Sophie intended to delay the closing and gain time before the restructuring was announced.",
  opportunity:
    "Sophie had legitimate access to Richard's office as his executive assistant. She entered at 8:16 PM, after Richard verified the agreement at 8:10 PM, and left at 8:24 PM. Later, at 8:38 PM, archive footage shows her concealing a red document wallet inside a sealed box. The original agreement was subsequently recovered from that wallet.",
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
        "A seven-page scanning session was recorded under Sophie's account while she was inside Richard's office. Although the page count matches the agreement, the scan record does not identify the document or prove who initiated the session. It is a supporting investigative lead, not proof of the theft.",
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
        "Archive footage shows Sophie placing a red document wallet inside an unscheduled archive box and sealing it with tamper-evident seal ST-1842 at 8:38 PM. This directly connects her to concealing the wallet, although its contents are not yet established.",
    },
    {
      clueId: 7,
      title: "The Missing Original",
      detail:
        "Investigators recovered the original acquisition agreement from the red wallet Sophie placed inside the box. Its seal, ST-1842, was intact, and continuous archive footage confirmed that the box remained undisturbed until recovery. This connects Sophie directly to concealing the missing agreement.",
    },
  ],
};
