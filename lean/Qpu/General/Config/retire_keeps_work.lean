
namespace Config

/-- Retiring a workspace never loses work: the test the retire workflow runs, `uncommitted == 0 && onBranch && !pushing`,
    holds exactly when nothing in it is uncommitted, its head is on a branch and no push still runs in it. Proved by
    Bool.and_eq_true, beq_iff_eq, Bool.not_eq_true' and and_assoc. -/
theorem retire_keeps_work (uncommitted : Nat) (onBranch pushing : Bool) :
    (uncommitted == 0 && onBranch && !pushing) = true ↔ uncommitted = 0 ∧ onBranch = true ∧ pushing = false := by
  rw [Bool.and_eq_true, Bool.and_eq_true, beq_iff_eq, Bool.not_eq_true']
  exact and_assoc

end Config
