import type { SuspectAnalysis } from "../../types/suspectAnalysis";

export const lockedRoomAnalysis: SuspectAnalysis[] = [
  {
    suspectId: 1,
    evidence: [
      {
        clueId: 5,
        type: "observation",
        explanation:
          "Adrian's audit trail reveals suspicious access to confidential files, but it does not connect Eleanor to that activity.",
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
          "The disturbed study confirms a confrontation occurred, but there is currently no evidence placing Daniel inside the study.",
      },
    ],
  },
  {
    suspectId: 3,
    evidence: [
      {
        clueId: 3,
        type: "supporting",
        explanation:
          "The automatic spring latch explains how someone could leave the study and make it appear locked from inside. Victoria's regular access to the office makes her familiarity with its arrangements relevant.",
      },
      {
        clueId: 4,
        type: "supporting",
        explanation:
          "The door was heard closing around 10:05 PM. This is consistent with the proposed time Victoria left the study, although the witness did not identify who closed it.",
      },
      {
        clueId: 5,
        type: "supporting",
        explanation:
          "Victoria's employee credentials were used to access confidential company files. Adrian's notes show that he intended to confront the person responsible. The audit trail establishes a possible motive, but does not prove who used the credentials.",
      },
      {
        clueId: 6,
        type: "contradicting",
        explanation:
          "A fibre matching Victoria's distinctive jacket was found on the damaged brass ornament. This conflicts with her claim that she never entered the study after 9 PM, although the fibre alone cannot establish when contact occurred.",
      },
      {
        clueId: 7,
        type: "supporting",
        explanation:
          "The missing Blackwood Diamond was discovered inside an archive binder in Victoria's office. Records indicate she handled the binder after the incident, directly connecting her to the stolen item.",
      },
    ],
  },
  {
    suspectId: 4,
    evidence: [
      {
        clueId: 5,
        type: "observation",
        explanation:
          "The audit trail concerns access to confidential files. It does not establish that Richard accessed them or participated in the incident.",
      },
    ],
  },
  {
    suspectId: 5,
    evidence: [
      {
        clueId: 1,
        type: "observation",
        explanation:
          "The blood trace and disturbed ornament indicate a physical confrontation, but there is no discovered evidence connecting Dr. Reed to it.",
      },
    ],
  },
  {
    suspectId: 6,
    evidence: [
      {
        clueId: 3,
        type: "observation",
        explanation:
          "Clara knows the mansion's door mechanisms through her work, but that knowledge alone does not connect her to the theft.",
      },
      {
        clueId: 4,
        type: "observation",
        explanation:
          "The staff timeline establishes when the door closed, but does not identify Clara or any other person as the one who closed it.",
      },
    ],
  },
];
