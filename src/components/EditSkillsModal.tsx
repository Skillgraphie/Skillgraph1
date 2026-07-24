import { useEffect, useState } from "react";
import styles from "./EditSkillsModal.module.css";
import buttons from "./Buttons.module.css";
import { LightningIcon, CloseIcon } from "./SidebarIcons";
import { useSkills, estimateReach, SUGGESTED_OFFERING, SUGGESTED_NEEDED, type EndorsedSkill } from "../skills/SkillsContext";

const OFFERING_MAX = 3;

interface EditSkillsModalProps {
  open: boolean;
  onClose: () => void;
}

export function EditSkillsModal({ open, onClose }: EditSkillsModalProps) {
  const { offering, needed, endorsements, setSkills } = useSkills();
  const [draftOffering, setDraftOffering] = useState<string[]>(offering);
  const [draftNeeded, setDraftNeeded] = useState<string[]>(needed);

  // Reset the draft from the last-saved context state every time the modal opens,
  // so an unsaved edit from a previous open never leaks in.
  useEffect(() => {
    if (open) {
      setDraftOffering(offering);
      setDraftNeeded(needed);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const removeOffering = (skill: string) => setDraftOffering((prev) => prev.filter((s) => s !== skill));
  const addOffering = (skill: string) => {
    if (draftOffering.length >= OFFERING_MAX || draftOffering.includes(skill)) return;
    setDraftOffering((prev) => [...prev, skill]);
  };

  const removeNeeded = (skill: string) => setDraftNeeded((prev) => prev.filter((s) => s !== skill));
  const addNeeded = (skill: string) => {
    if (draftNeeded.includes(skill)) return;
    setDraftNeeded((prev) => [...prev, skill]);
  };

  const draftEndorsements: EndorsedSkill[] = draftOffering.map(
    (name) => endorsements.find((e) => e.name === name) ?? { name, count: 0 },
  );
  const maxCount = Math.max(1, ...draftEndorsements.map((e) => e.count));

  const { reach, likelyMatches } = estimateReach(draftOffering, draftNeeded);

  const handleSave = () => {
    setSkills(draftOffering, draftNeeded);
    onClose();
  };

  return (
    <div
      className={styles.backdrop}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.modal} role="dialog" aria-modal="true" aria-label="Edit skills">
        <div className={styles.header}>
          <span className={styles.headerIcon}>
            <LightningIcon />
          </span>
          <div className={styles.headerText}>
            <h2 className={styles.title}>Edit skills</h2>
            <p className={styles.subtitle}>What you offer and what you need. This drives every match nearby.</p>
          </div>
          <button type="button" className={styles.closeBtn} aria-label="Close" onClick={onClose}>
            <CloseIcon />
          </button>
        </div>

        <div className={styles.body}>
          <div className={styles.formCol}>
            <section>
              <div className={styles.sectionLabelRow}>
                <span className={styles.sectionLabel}>What you offer</span>
                <span className={styles.sectionCount}>
                  {draftOffering.length}/{OFFERING_MAX}
                </span>
              </div>
              <p className={styles.sectionHint}>Pick 1–3 you're confident trading.</p>

              <div className={styles.pillBox}>
                {draftOffering.map((skill) => (
                  <span key={skill} className={`${styles.chip} ${styles.chipOffering}`}>
                    {skill}
                    <button
                      type="button"
                      className={styles.chipRemove}
                      aria-label={`Remove ${skill}`}
                      onClick={() => removeOffering(skill)}
                    >
                      <CloseIcon size={11} />
                    </button>
                  </span>
                ))}
              </div>

              <div className={styles.suggestedRow}>
                <span className={styles.suggestedLabel}>Suggested</span>
                {SUGGESTED_OFFERING.filter((s) => !draftOffering.includes(s)).map((skill) => {
                  const disabled = draftOffering.length >= OFFERING_MAX;
                  return (
                    <button
                      key={skill}
                      type="button"
                      className={`${styles.suggestedChip} ${disabled ? styles.suggestedChipDisabled : ""}`}
                      disabled={disabled}
                      onClick={() => addOffering(skill)}
                    >
                      + {skill}
                    </button>
                  );
                })}
              </div>
            </section>

            <section>
              <span className={styles.sectionLabel}>Endorsements</span>
              <p className={styles.sectionHint}>Nearby members vouch for these. You can't add your own.</p>

              {draftEndorsements.map((skill) => (
                <div key={skill.name} className={styles.endorsementRow}>
                  <span className={styles.endorsementName}>{skill.name}</span>
                  <div className={styles.endorsementTrack}>
                    <div
                      className={styles.endorsementFill}
                      style={{ width: `${(skill.count / maxCount) * 100}%` }}
                    />
                  </div>
                  <span className={styles.endorsementCount}>{skill.count}</span>
                </div>
              ))}
            </section>

            <section>
              <span className={styles.sectionLabel}>What you need</span>
              <p className={styles.sectionHint}>What would close the gap? This is what we match you against.</p>

              <div className={styles.pillBox}>
                {draftNeeded.map((skill) => (
                  <span key={skill} className={`${styles.chip} ${styles.chipNeeded}`}>
                    {skill}
                    <button
                      type="button"
                      className={styles.chipRemove}
                      aria-label={`Remove ${skill}`}
                      onClick={() => removeNeeded(skill)}
                    >
                      <CloseIcon size={11} />
                    </button>
                  </span>
                ))}
              </div>

              <div className={styles.suggestedRow}>
                <span className={styles.suggestedLabel}>Suggested</span>
                {SUGGESTED_NEEDED.filter((s) => !draftNeeded.includes(s)).map((skill) => (
                  <button key={skill} type="button" className={styles.suggestedChip} onClick={() => addNeeded(skill)}>
                    + {skill}
                  </button>
                ))}
              </div>
            </section>
          </div>

          <div className={styles.previewCol}>
            <span className={styles.previewLabel}>PREVIEW</span>

            <div className={styles.previewCard}>
              <div className={styles.previewTitle}>Skills</div>

              <span className={styles.previewGroupLabel}>Offering</span>
              <div className={styles.previewTags}>
                {draftOffering.map((skill) => (
                  <span key={skill} className={`${styles.chip} ${styles.chipOffering}`}>
                    {skill}
                  </span>
                ))}
              </div>

              <span className={styles.previewGroupLabel}>Looking for</span>
              <div className={styles.previewTags}>
                {draftNeeded.map((skill) => (
                  <span key={skill} className={`${styles.chip} ${styles.chipNeeded}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className={styles.reachCard}>
              <div className={styles.reachLabel}>
                <span className={styles.reachDot} />
                ESTIMATED REACH
              </div>
              <div className={styles.reachValue}>{reach}</div>
              <p className={styles.reachSub}>people nearby offer or want your skills</p>
              <div className={styles.reachMatches}>~{likelyMatches} likely matches</div>
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <button type="button" className={`${buttons.btn} ${buttons.ghost} ${buttons.small}`} onClick={onClose}>
            Cancel
          </button>
          <span className={styles.footerSummary}>
            {draftOffering.length} offered · {draftNeeded.length} needed
          </span>
          <button type="button" className={`${buttons.btn} ${buttons.primary} ${buttons.small}`} onClick={handleSave}>
            Save skills
          </button>
        </div>
      </div>
    </div>
  );
}
