
import type { Suspect } from "../../types/suspect";

export const lockedRoomSuspects: Suspect[] = [
  {
    id: 1,
    name: "Eleanor Blackwood",
    role: "Wife of Adrian",
    description: "Adrian's wife, who was aware of his plans to change his will.",
    motive: "She could benefit financially from Adrian's inheritance.",
    alibi: "Claims she was reading in the upstairs lounge.",
  },
  {
    id: 2,
    name: "Daniel Blackwood",
    role: "Son of Adrian",
    description: "Adrian's son, who has recently been struggling with gambling debts.",
    motive: "He desperately needed money and had argued with Adrian about finances.",
    alibi: "Claims he was playing billiards.",
  },
  {
    id: 3,
    name: "Victoria Hale",
    role: "Personal Assistant",
    description: "Adrian's trusted assistant who regularly managed his office and documents.",
    motive: "Adrian had discovered suspicious access to confidential company files.",
    alibi: "Claims she was organizing documents in the adjoining office.",
  },
  {
    id: 4,
    name: "Richard Moore",
    role: "Business Partner",
    description: "Adrian's business partner, whose relationship with him had recently become strained.",
    motive: "Adrian was investigating suspicious company transactions.",
    alibi: "Claims he was making a business call in the conservatory.",
  },
  {
    id: 5,
    name: "Dr. Samuel Reed",
    role: "Family Physician",
    description: "The family physician who has treated Adrian for several years.",
    motive: "Adrian knew a personal secret that could damage his professional reputation.",
    alibi: "Claims he was preparing medical supplies in the guest room.",
  },
  {
    id: 6,
    name: "Clara Bennett",
    role: "Housekeeper",
    description: "The longtime housekeeper who knows the mansion and its daily routines.",
    motive: "She feared losing her position after many years of service.",
    alibi: "Claims she was in the kitchen with another staff member.",
  },
];
