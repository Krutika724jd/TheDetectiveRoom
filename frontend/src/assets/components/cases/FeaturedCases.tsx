import { Clock3, ArrowUpRight, Fingerprint } from "lucide-react";
import { Link } from "react-router-dom";
import { caseCatalog } from "../../../data/cases/caseCatalog";
import { useState, useEffect } from "react";
import { getPlayerProfile } from "../../../utils/playerStorage";
function FeaturedCases() {
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [profile, setProfile] = useState(() => getPlayerProfile());

  useEffect(() => {
    setProfile(getPlayerProfile());
  }, []);
  const filteredCases =
    selectedDifficulty === "All"
      ? caseCatalog
      : caseCatalog.filter(
          (mystery) => mystery.difficulty === selectedDifficulty,
        );
  const getCaseStatus = (caseId: string) => {
    const isCompleted = profile.caseHistory.some(
      (item) => item.caseId === caseId,
    );

    if (isCompleted) return "Completed";

    const isInProgress = profile.caseProgress.some(
      (item) => item.caseId === caseId,
    );

    return isInProgress ? "In Progress" : "Not Started";
  };
  return (
    <section
      id="cases"
      className="border-b border-white/10 bg-[#141519] px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-14 text-center">
          <p className="text-xs font-semibold tracking-[5px] text-[#C49A52]">
            CHOOSE YOUR INVESTIGATION
          </p>

          <h2 className="mt-4 font-serif text-4xl text-[#F5F1E8] md:text-5xl">
            Featured Mysteries
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400">
            Every case has a secret. Examine the evidence, question the suspects
            and uncover the truth.
          </p>
        </div>
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {["All", "Easy", "Medium", "Hard"].map((difficulty) => (
            <button
              key={difficulty}
              onClick={() => setSelectedDifficulty(difficulty)}
              className={`rounded-full px-5 py-2 text-sm transition ${
                selectedDifficulty === difficulty
                  ? "bg-[#C49A52] text-black"
                  : "border border-white/10 text-gray-400 hover:border-[#C49A52] hover:text-[#C49A52]"
              }`}
            >
              {difficulty}
            </button>
          ))}
        </div>
        {/* Case Cards */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredCases.length > 0 ? (
            filteredCases.map((mystery) => (
              <article
                key={mystery.id}
                className={`group overflow-hidden border bg-[#1C1E23] transition duration-300 ${
                  mystery.isAvailable
                    ? "border-white/10 hover:-translate-y-2 hover:border-[#C49A52]/60"
                    : "border-white/5 opacity-70"
                }`}
              >
                {/* Card Visual */}
                <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-[#29251F] via-[#1C1E23] to-[#101114]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(196,154,82,0.12),_transparent_70%)]" />

                  <Fingerprint
                    size={76}
                    strokeWidth={0.8}
                    className="relative text-[#C49A52]/70 transition duration-300 group-hover:scale-110"
                  />

                  <span className="absolute left-5 top-5 text-xs tracking-[3px] text-[#C49A52]">
                    {mystery.caseNumber}
                  </span>

                  <span className="absolute bottom-5 right-5 text-[10px] tracking-[3px] text-gray-500">
                    CLASSIFIED
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className={`border px-3 py-1 text-xs ${
                          mystery.difficulty === "Easy"
                            ? "border-emerald-500/30 text-emerald-400"
                            : mystery.difficulty === "Medium"
                              ? "border-[#C49A52]/30 text-[#C49A52]"
                              : "border-rose-500/30 text-rose-400"
                        }`}
                      >
                        {mystery.difficulty}
                      </span>

                      <span
                        className={`text-[10px] font-medium ${
                          getCaseStatus(mystery.id) === "Completed"
                            ? "text-emerald-400"
                            : getCaseStatus(mystery.id) === "In Progress"
                              ? "text-[#C49A52]"
                              : "text-gray-500"
                        }`}
                      >
                        {getCaseStatus(mystery.id)}
                      </span>
                    </div>

                    <span className="flex items-center gap-2 text-xs text-gray-500">
                      <Clock3 size={14} />
                      {mystery.time}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl text-[#F5F1E8] transition group-hover:text-[#C49A52]">
                    {mystery.title}
                  </h3>

                  <p className="mt-4 min-h-20 text-sm leading-7 text-gray-400">
                    {mystery.description}
                  </p>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    {mystery.isAvailable && mystery.path ? (
                      <Link
                        to={mystery.path}
                        className="flex w-full items-center justify-between text-sm text-[#C49A52] transition hover:text-[#d8b36f]"
                      >
                        Start Investigation
                        <ArrowUpRight size={16} />
                      </Link>
                    ) : (
                      <span className="flex w-full cursor-not-allowed items-center justify-between text-sm text-gray-500">
                        Coming Soon
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="col-span-full rounded-xl border border-white/10 bg-[#1C1E23] px-6 py-12 text-center">
              <p className="text-lg font-semibold text-white">No cases found</p>
              <p className="mt-2 text-sm text-gray-400">
                There are no cases available at this difficulty yet.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default FeaturedCases;
