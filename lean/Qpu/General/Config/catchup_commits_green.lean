
namespace Config

/-- A branch caught up with its base is committed only when it is deploy green: the test the catchup workflow runs,
    `handConflicts == 0 && e2e && deploy`, holds exactly when no hand-written conflict is left, the e2e gate decoded and a
    dry-run deploy built. Proved by Bool.and_eq_true, beq_iff_eq and and_assoc. -/
theorem catchup_commits_green (handConflicts : Nat) (e2e deploy : Bool) :
    (handConflicts == 0 && e2e && deploy) = true ↔ handConflicts = 0 ∧ e2e = true ∧ deploy = true := by
  rw [Bool.and_eq_true, Bool.and_eq_true, beq_iff_eq]
  exact and_assoc

end Config
