import { useState, useEffect, useRef } from "react";
import { Navigate, useParams } from "react-router-dom";
import { ArrowLeft, FileText, Clock, Search, LockKeyhole } from "lucide-react";
import SuspectsSection from "../../assets/components/cases/SuspectsSection";
import ClueInvestigation from "../../assets/components/cases/ClueInvestigation";
import AccusationSection from "../../assets/components/cases/AccusationSection";
import { missingNecklaceSuspects } from "../../data/cases/missingNecklace";
import { missingNecklaceClues } from "../../data/cases/missingNecklaceClues";
import { missingNecklaceAnalysis } from "../../data/cases/missingNecklaceAnalysis";
import { lockedRoomSuspects } from "../../data/cases/lockedRoom";
import { lockedRoomClues } from "../../data/cases/lockedRoomClues";
import { lockedRoomAnalysis } from "../../data/cases/lockedRoomAnalysis";
import { lockedRoomVerdict } from "../../data/cases/lockedRoomVerdict";
import { missingNecklaceVerdict } from "../../data/cases/missingNecklaceVerdict";
import { lockedOfficeSuspects } from "../../data/cases/lockedOffice";
import { lockedOfficeClues } from "../../data/cases/lockedOfficeClues";
import { lockedOfficeAnalysis } from "../../data/cases/lockedOfficeAnalysis";
import { lockedOfficeVerdict } from "../../data/cases/lockedOfficeVerdict";
import { saveCaseProgress, getPlayerProfile } from "../../utils/playerStorage";
const caseData = {
  "missing-necklace": {
    id: "missing-necklace",
    caseNumber: "CASE FILE 001",
    title: "The Missing Necklace",
    difficulty: "Easy",
    time: "10–15 min",
    description:
      "A diamond necklace disappears during a birthday party. Four people, four different stories. Can you identify the thief?",
    suspects: missingNecklaceSuspects,
    clues: missingNecklaceClues,
    analysis: missingNecklaceAnalysis,
    verdict: missingNecklaceVerdict,
    briefing: [
      "Priya was celebrating her birthday at home with friends and family. Earlier that evening, she had placed her valuable diamond necklace inside her bedroom drawer.",
      "Later, when she returned to her bedroom, she discovered that the necklace was missing. The drawer was no longer holding the valuable jewellery.",
      "Four people had access to the house during the evening. Each person has given an account of their activities.",
    ],
    mission:
      "Investigate the suspects, examine the clues, identify inconsistencies and determine what happened to the missing necklace.",
    suspectDescription:
      "Four people were present at the birthday celebration. Each has a story to tell, but whose story can you trust?",
    finalNote:
      "The evidence raises serious questions about Vikram's alibi and places him near the guest bedroom. However, the clues are circumstantial rather than direct proof of the theft.",
  },

  "locked-room": {
    id: "locked-room",
    caseNumber: "CASE FILE 002",
    title: "The Locked Room Mystery",
    difficulty: "Medium",
    time: "20–25 min",
    description:
      "Adrian Blackwood is found unconscious in a locked study at Blackwood Mansion. The Blackwood Diamond has disappeared. Six suspects, one locked room, and a hidden truth. Can you uncover what happened?",
    suspects: lockedRoomSuspects,
    clues: lockedRoomClues,
    analysis: lockedRoomAnalysis,
    verdict: lockedRoomVerdict,
    briefing: [
      "During a gathering at Blackwood Mansion, Adrian Blackwood was found unconscious inside his private study at 10:30 PM.",
      "The study door was locked, its windows were secured, and there were no signs of forced entry. The valuable Blackwood Diamond had also disappeared.",
      "Six people were present at the mansion. Each has a different account of their activities, but someone is hiding the truth.",
    ],
    mission:
      "Investigate the six suspects, examine the evidence, uncover how the locked room mystery was possible and identify who attacked Adrian and stole the diamond.",
    suspectDescription:
      "Six people were present at Blackwood Mansion. Each has a motive, an alibi and something to hide. Whose story can you trust?",
    finalNote:
      "The audit trail establishes a possible motive, while the fibre evidence connects Victoria's jacket to the damaged ornament. Most significantly, the missing diamond was discovered inside a binder in her adjoining office, supported by records showing she handled it after the incident. Together, these clues strongly implicate Victoria.",
  },
  "locked-office": {
    id: "locked-office",
    caseNumber: "CASE 003",
    title: "The Locked Office",
    difficulty: "Medium",
    time: "20–25 min",
    description:
      "A confidential acquisition agreement disappears from a locked executive office. Five suspects, one missing document, and a theft that happened before anyone noticed.",
    briefing: [
      "Sterling Technologies is preparing for a confidential acquisition worth millions. Only a handful of senior employees know the details.",
      "At 9:30 PM, Director Richard Sterling returns to his office and discovers that the original acquisition agreement is missing.",
      "The office was locked, the windows were secured, and there are no signs of forced entry. Five employees were present in the building that evening.",
      "Everyone initially believes the agreement was stolen after Richard locked the office. But the investigation may reveal that the theft happened much earlier.",
    ],
    mission:
      "Identify who stole the original acquisition agreement, establish when it disappeared, and uncover how the culprit concealed it.",
    suspectDescription:
      "Five employees had possible motives connected to the confidential acquisition. Examine their statements, movements and the evidence before making your accusation.",
    suspects: lockedOfficeSuspects,
    clues: lockedOfficeClues,
    analysis: lockedOfficeAnalysis,
    verdict: lockedOfficeVerdict,
    finalNote:
      "The locked office was never the real puzzle. The timing was. Look carefully at when the agreement was last verified and who had access before the door was locked.",
  },
};

function InvestigationPage() {
  const [discoveredClues, setDiscoveredClues] = useState<number[]>([]);
  const { caseId } = useParams();
  const previousCaseId = useRef(caseId);
  useEffect(() => {
    if (previousCaseId.current !== caseId) {
      previousCaseId.current = caseId;
      return;
    }

    if (caseId && discoveredClues.length > 0) {
      saveCaseProgress(caseId, discoveredClues);
    }
  }, [caseId, discoveredClues]);
  const [accusedSuspectId, setAccusedSuspectId] = useState<number | null>(null);
  const [isAccusationSubmitted, setIsAccusationSubmitted] = useState(false);
  const [isVerdictRevealed, setIsVerdictRevealed] = useState(false);
  const [reasoning, setReasoning] = useState("");

  useEffect(() => {
    const savedProgress = getPlayerProfile().caseProgress.find(
      (item) => item.caseId === caseId,
    );

    setDiscoveredClues(savedProgress?.discoveredClueIds ?? []);
    setAccusedSuspectId(null);
    setIsAccusationSubmitted(false);
    setIsVerdictRevealed(false);
    setReasoning("");
  }, [caseId]);
  const activeCase = caseData[caseId as keyof typeof caseData];
  if (!activeCase) {
    return <Navigate to="/" replace />;
  }
  console.log(activeCase, "activeCase");
  const handleReplayCase = () => {
    setDiscoveredClues([]);
    setAccusedSuspectId(null);
    setIsAccusationSubmitted(false);
    setIsVerdictRevealed(false);
    setReasoning("");
  };
  return (
    <main className="min-h-screen bg-[#101114] text-[#F5F1E8]">
      {/* Top Navigation */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a
            href="/"
            className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-[#C49A52]"
          >
            <ArrowLeft size={17} />
            Back to Cases
          </a>

          <span className="text-xs tracking-[3px] text-[#C49A52]">
            THE DETECTIVE ROOM
          </span>

          <span className="text-xs text-gray-500">GUEST MODE</span>
        </div>
      </header>

      {/* Case Introduction */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="text-center">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#C49A52]/50" />
            <p className="text-xs tracking-[5px] text-[#C49A52]">
              {activeCase.caseNumber}
            </p>
            <span className="h-px w-12 bg-[#C49A52]/50" />
          </div>

          <h1 className="font-serif text-4xl leading-tight md:text-6xl">
            {activeCase.title}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-gray-400">
            {activeCase.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <span className="border border-emerald-500/30 px-4 py-2 text-xs text-emerald-400">
              {activeCase.difficulty}
            </span>

            <span className="flex items-center gap-2 text-xs text-gray-400">
              <Clock size={15} />
              {activeCase.time}
            </span>

            <span className="flex items-center gap-2 text-xs text-gray-400">
              <FileText size={15} />
              MYSTERY INVESTIGATION
            </span>
          </div>
        </div>

        {/* Case Briefing */}
        <div className="mt-16 border border-[#C49A52]/30 bg-[#1C1E23] p-7 md:p-10">
          <div className="flex items-center gap-3">
            <LockKeyhole size={20} className="text-[#C49A52]" />

            <h2 className="font-serif text-2xl">Case Briefing</h2>
          </div>

          <div className="mt-7 space-y-5 text-sm leading-8 text-gray-400">
            {activeCase.briefing.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="text-xs tracking-[3px] text-[#C49A52]">
              YOUR MISSION
            </p>

            <p className="mt-3 text-sm leading-7 text-gray-300">
              {activeCase.mission}
            </p>
          </div>
        </div>

        {/* Coming Next */}
        <div className="mt-10 flex flex-col items-center text-center">
          <Search size={28} className="text-[#C49A52]" />

          <h3 className="mt-4 font-serif text-2xl">
            Your Investigation Begins
          </h3>

          <p className="mt-3 text-sm text-gray-500">
            Suspect profiles and evidence will appear in the next stage.
          </p>
        </div>
      </section>
      <SuspectsSection
        suspects={activeCase.suspects}
        description={activeCase.suspectDescription}
      />

      <ClueInvestigation
        suspects={activeCase.suspects}
        clues={activeCase.clues}
        analysis={activeCase.analysis}
        discoveredClues={discoveredClues}
        setDiscoveredClues={setDiscoveredClues}
      />

      <AccusationSection
        suspects={activeCase.suspects}
        verdict={activeCase.verdict}
        caseId={activeCase.id}
        caseTitle={activeCase.title}
        caseNumber={activeCase.caseNumber}
        finalNote={activeCase.finalNote}
        accusedSuspectId={accusedSuspectId}
        setAccusedSuspectId={setAccusedSuspectId}
        isAccusationSubmitted={isAccusationSubmitted}
        setIsAccusationSubmitted={setIsAccusationSubmitted}
        discoveredClues={discoveredClues}
        isVerdictRevealed={isVerdictRevealed}
        setIsVerdictRevealed={setIsVerdictRevealed}
        onReplayCase={handleReplayCase}
        reasoning={reasoning}
        setReasoning={setReasoning}
      />
    </main>
  );
}

export default InvestigationPage;
