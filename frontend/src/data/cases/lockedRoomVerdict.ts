
import type { CaseVerdict } from "../../types/caseVerdict";

export const lockedRoomVerdict: CaseVerdict = {
  culpritId: 3,

  title: "The Truth Behind the Locked Room",

  summary:
    "Victoria Hale attacked Adrian Blackwood and stole the Blackwood Diamond. She used the study's automatic spring latch to make it appear that nobody could have left the locked room.",

  motive:
    "Adrian discovered that confidential company files had been accessed using Victoria's employee credentials. Fearing that he would expose her involvement in the information leak, Victoria confronted him and attempted to prevent him from revealing the truth.",

  opportunity:
    "Victoria's position as Adrian's personal assistant gave her regular access to the study, knowledge of its door mechanism and familiarity with the diamond's display case. The staff timeline places the door closing at approximately 10:05 PM, consistent with her departure.",

  explanation: [
    {
      clueId: 1,
      title: "The Disturbed Study",
      detail:
        "The scattered papers, fallen brass ornament and small blood trace indicate that Adrian was involved in a physical confrontation inside the study. The damaged ornament was likely used to strike him.",
    },
    {
      clueId: 2,
      title: "The Empty Display Case",
      detail:
        "The Blackwood Diamond was deliberately removed from its display case. The absence of forced entry suggests that the person responsible could access the case.",
    },
    {
      clueId: 3,
      title: "The Spring-Latch Mechanism",
      detail:
        "The study door automatically locked when closed. Victoria could leave the room and allow the latch to engage, creating the false impression that Adrian had locked himself inside.",
    },
    {
      clueId: 4,
      title: "The Staff Timeline",
      detail:
        "A staff member heard the study door close at approximately 10:05 PM. This supports the timeline of Victoria leaving the study, although the witness did not identify her directly.",
    },
    {
      clueId: 5,
      title: "The Confidential Audit Trail",
      detail:
        "The audit report shows that confidential company files were accessed using Victoria's employee credentials. Adrian intended to confront the person responsible, giving Victoria a possible motive to silence him.",
    },
    {
      clueId: 6,
      title: "The Fabric Fibre",
      detail:
        "A distinctive fibre matching Victoria's jacket was found caught on the damaged brass ornament. This connects her clothing to the likely weapon and contradicts her claim that she never entered the study after 9 PM.",
    },
    {
      clueId: 7,
      title: "The Hidden Diamond",
      detail:
        "The missing Blackwood Diamond was discovered inside a hollow compartment of an archive binder in Victoria's adjoining office. Records show she handled the binder after the incident, strongly connecting her to the stolen diamond.",
    },
  ],
};
