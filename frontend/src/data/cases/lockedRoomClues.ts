
import type { Clue } from "../../types/clue";

export const lockedRoomClues: Clue[] = [
  {
    id: 1,
    title: "The Disturbed Study",
    category: "Physical Evidence",
    description:
      "Adrian's private study appears to have been disturbed during a confrontation.",
    evidence:
      "Scattered papers, a fallen brass desk ornament and a small blood trace are found near the desk. The ornament has a damaged edge, suggesting it was involved in a physical struggle.",
    sequence: 1,
  },
  {
    id: 2,
    title: "The Empty Display Case",
    category: "Physical Evidence",
    description:
      "The display case that normally holds the Blackwood Diamond has been found empty.",
    evidence:
      "The display case shows no signs of forced entry or damage. The diamond appears to have been deliberately removed.",
    sequence: 2,
  },
  {
    id: 3,
    title: "The Spring-Latch Mechanism",
    category: "Technical Evidence",
    description:
      "An inspection of the study door reveals an important detail about its locking mechanism.",
    evidence:
      "A maintenance note confirms that the door automatically latches when closed. It can be closed from outside without a key, creating the appearance that someone locked the room from within.",
    sequence: 3,
  },
  {
    id: 4,
    title: "The Staff Timeline",
    category: "Witness Statements",
    description:
      "A staff member remembers hearing the study door close shortly after 10 PM.",
    evidence:
      "The staff member recalls hearing the study door close at approximately 10:05 PM. Nobody actually saw who closed it. This supports the possibility that someone left the study around that time.",
    sequence: 4,
  },
  {
    id: 5,
    title: "The Confidential Audit Trail",
    category: "Documentary Evidence",
    description:
      "A report found among Adrian's confidential documents reveals suspicious access to company information.",
    evidence:
      "The audit trail shows that confidential company files were accessed using Victoria Hale's employee credentials. Adrian had written a note indicating that he intended to confront the person responsible. The credentials establish a connection but do not independently prove who used them.",
    sequence: 5,
  },
  {
    id: 6,
    title: "The Fabric Fibre",
    category: "Forensic Evidence",
    description:
      "A distinctive fibre is discovered caught on the damaged edge of the brass desk ornament.",
    evidence:
      "Forensic examination finds that the fibre's material and weave match the unusual fabric of Victoria Hale's jacket. This suggests her clothing came into contact with the ornament, although the match alone does not establish when or how.",
    sequence: 6,
  },
  {
    id: 7,
    title: "The Hidden Diamond",
    category: "Physical Evidence",
    description:
      "A search of the adjoining office reveals something unexpected inside an archive binder.",
    evidence:
      "The missing Blackwood Diamond is discovered inside a hollow compartment of an archive binder in Victoria's office. Office records indicate that Victoria handled the binder after the incident.",
    sequence: 7,
  },
];
