import { createContext, useContext, useState, type ReactNode } from "react";

export interface EndorsedSkill {
  name: string;
  count: number;
}

interface SkillsContextValue {
  offering: string[];
  needed: string[];
  endorsements: EndorsedSkill[];
  setSkills: (offering: string[], needed: string[]) => void;
}

// Seed data mirrors the current demo profile (Brand design / Identity / UI design offered,
// Backend dev needed). Endorsement counts are the only source of truth for the progress bars
// in EditSkillsModal — a skill with no entry here shows a 0-count bar.
const INITIAL_OFFERING = ["Brand design", "Identity", "UI design"];
const INITIAL_NEEDED = ["Backend dev"];
const ENDORSEMENT_COUNTS: Record<string, number> = {
  "Brand design": 142,
  Identity: 58,
  "UI design": 37,
  "Web design": 21,
  Print: 12,
  Illustration: 9,
  "Type design": 6,
  Motion: 4,
  "3D": 3,
};

const SkillsContext = createContext<SkillsContextValue | null>(null);

export function SkillsProvider({ children }: { children: ReactNode }) {
  const [offering, setOffering] = useState<string[]>(INITIAL_OFFERING);
  const [needed, setNeeded] = useState<string[]>(INITIAL_NEEDED);

  const setSkills = (nextOffering: string[], nextNeeded: string[]) => {
    // TODO: replace with a real Supabase write — e.g.
    // await supabase.from("profiles").update({ offering: nextOffering, needed: nextNeeded }).eq("id", user.id)
    setOffering(nextOffering);
    setNeeded(nextNeeded);
  };

  const endorsements = offering.map((name) => ({ name, count: ENDORSEMENT_COUNTS[name] ?? 0 }));

  return (
    <SkillsContext.Provider value={{ offering, needed, endorsements, setSkills }}>{children}</SkillsContext.Provider>
  );
}

export function useSkills() {
  const ctx = useContext(SkillsContext);
  if (!ctx) throw new Error("useSkills must be used within SkillsProvider");
  return ctx;
}

export const SUGGESTED_OFFERING = ["Web design", "Print", "Illustration", "Type design", "Motion", "3D"];
export const SUGGESTED_NEEDED = ["Frontend dev", "DevOps", "Data", "Legal", "Marketing"];

// TODO: replace with a real Supabase query — count profiles within the user's radius whose
// offering/needed lists overlap this draft's offering/needed, instead of this placeholder formula.
export function estimateReach(offering: string[], needed: string[]) {
  const reach = 420 + offering.length * 65 + needed.length * 90;
  const likelyMatches = Math.max(1, Math.round(reach / 60));
  return { reach, likelyMatches };
}
