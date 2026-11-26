import { useState, type Dispatch, type SetStateAction } from "react";
import { Fingerprint, Send, CheckCircle2 } from "lucide-react";
import CaseVerdict from "./CaseVerdict";
import type { Suspect } from "../../../types/suspect";
import type { CaseVerdict as CaseVerdictType } from "../../../types/caseVerdict";
import { saveCaseResult } from "../../../utils/playerStorage";
interface AccusationSectionProps {
  suspects: Suspect[];
  verdict: CaseVerdictType;
  caseId: string;
  caseTitle: string;
  accusedSuspectId: number | null;
  setAccusedSuspectId: Dispatch<SetStateAction<number | null>>;
  isAccusationSubmitted: boolean;
  setIsAccusationSubmitted: Dispatch<SetStateAction<boolean>>;
  discoveredClues: number[];
  setIsVerdictRevealed: Dispatch<SetStateAction<boolean>>;
  isVerdictRevealed: boolean;
  onReplayCase: () => void;
  reasoning: string;
  setReasoning: Dispatch<SetStateAction<string>>;
  finalNote: string;
  caseNumber: string;
}
function AccusationSection({
  suspects,
  verdict,
  caseId,
  caseTitle,
  accusedSuspectId,
  setAccusedSuspectId,
  isAccusationSubmitted,
  setIsAccusationSubmitted,
  discoveredClues,
  isVerdictRevealed,
  setIsVerdictRevealed,
  onReplayCase,
  reasoning,
  setReasoning,
  caseNumber,
  finalNote,
}: AccusationSectionProps) {
  const selectedSuspect = suspects.find(
    (suspect) => suspect.id === accusedSuspectId,
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedSuspect || !reasoning.trim()) {
      return;
    }

    setIsAccusationSubmitted(true);
  };

  const handleRevealVerdict = () => {
    if (isVerdictRevealed || accusedSuspectId === null) {
      return;
    }

    const totalClues = verdict.explanation.length;

    const isCorrectAccusation = accusedSuspectId === verdict.culpritId;

    const totalScore =
      (isCorrectAccusation ? 500 : 0) +
      discoveredClues.length * 50 +
      (discoveredClues.length === totalClues ? 250 : 0) +
      100;

    const detectiveRating =
      totalScore >= 1000
        ? "S"
        : totalScore >= 800
          ? "A"
          : totalScore >= 600
            ? "B"
            : "C";

    saveCaseResult({
      caseId,
      caseTitle,
      score: totalScore,
      rating: detectiveRating,
      isCorrectAccusation,
      discoveredClues: discoveredClues.length,
      totalClues,
      completedAt: new Date().toISOString(),
    });

    setIsVerdictRevealed(true);
  };

  return (
    <section className="mt-16 border-t border-white/10 px-6 pt-12">
      <div className="mb-8">
        <p className="text-xs font-semibold tracking-[4px] text-[#C49A52]">
          FINAL INVESTIGATION
        </p>

        <h2 className="mt-3 font-serif text-3xl text-[#F5F1E8]">
          Make Your Accusation
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-400">
          You've examined the suspects and collected the evidence. Now decide
          who you believe is responsible for the missing necklace.
        </p>
      </div>

      {isAccusationSubmitted ? (
        <div className="border border-[#C49A52]/30 bg-[#1C1E23] p-8">
          <CheckCircle2 size={40} className="text-[#C49A52]" />

          <h3 className="mt-5 font-serif text-2xl text-[#F5F1E8]">
            Accusation Submitted
          </h3>

          <p className="mt-3 text-sm leading-7 text-gray-400">
            You have accused{" "}
            <span className="font-semibold text-[#C49A52]">
              {selectedSuspect?.name}
            </span>
            .
          </p>

          <div className="mt-6 border-l-2 border-[#C49A52] bg-[#25262A] p-4">
            <p className="text-xs font-semibold tracking-widest text-[#C49A52]">
              YOUR REASONING
            </p>

            <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-gray-300">
              {reasoning}
            </p>
          </div>

          <p className="mt-6 text-sm text-gray-500">
            Your accusation has been recorded. Are you ready to discover the
            truth?
          </p>

          <button
            type="button"
            onClick={handleRevealVerdict}
            className="mt-7 flex items-center justify-center gap-3 bg-[#C49A52] px-7 py-4 text-xs font-bold tracking-widest text-[#101114] transition hover:bg-[#D6AD68]"
          >
            REVEAL CASE VERDICT
            <Fingerprint size={16} />
          </button>

          {isVerdictRevealed && accusedSuspectId !== null && (
            <CaseVerdict
              verdict={verdict}
              suspects={suspects}
              caseNumber={caseNumber}
              caseTitle={caseTitle}
              finalNote={finalNote}
              accusedSuspectId={accusedSuspectId}
              discoveredClues={discoveredClues}
              onReplayCase={onReplayCase}
            />
          )}
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="border border-white/10 bg-[#1C1E23] p-6 md:p-8"
        >
          <div className="mb-7">
            <label
              htmlFor="accused-suspect"
              className="mb-3 block text-xs font-semibold tracking-widest text-[#C49A52]"
            >
              WHO IS THE CULPRIT?
            </label>

            <div className="flex items-center gap-3 border border-white/10 bg-[#25262A] px-4">
              <Fingerprint size={20} className="shrink-0 text-[#C49A52]" />

              <select
                id="accused-suspect"
                value={accusedSuspectId?.toString() ?? ""}
                onChange={(e) =>
                  setAccusedSuspectId(
                    e.target.value ? Number(e.target.value) : null,
                  )
                }
                required
                className="w-full bg-transparent py-4 text-sm text-[#F5F1E8] outline-none"
              >
                <option value="" disabled className="bg-[#25262A]">
                  Select a suspect
                </option>

                {suspects.map((suspect) => (
                  <option
                    key={suspect.id}
                    value={suspect.id}
                    className="bg-[#25262A]"
                  >
                    {suspect.name} — {suspect.role}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-7">
            <label
              htmlFor="accusation-reasoning"
              className="mb-3 block text-xs font-semibold tracking-widest text-[#C49A52]"
            >
              EXPLAIN YOUR REASONING
            </label>

            <textarea
              id="accusation-reasoning"
              value={reasoning}
              onChange={(event) => setReasoning(event.target.value)}
              required
              minLength={20}
              rows={6}
              placeholder="Which clues made you suspicious? Explain how the evidence supports your accusation..."
              className="w-full resize-y border border-white/10 bg-[#25262A] p-4 text-sm leading-7 text-[#F5F1E8] outline-none placeholder:text-gray-600 focus:border-[#C49A52]"
            />

            <p className="mt-2 text-xs text-gray-500">
              Minimum 20 characters. Support your accusation with evidence.
            </p>
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-3 bg-[#C49A52] px-7 py-4 text-xs font-bold tracking-widest text-[#101114] transition hover:bg-[#D6AD68]"
          >
            SUBMIT ACCUSATION
            <Send size={15} />
          </button>
        </form>
      )}
    </section>
  );
}

export default AccusationSection;
