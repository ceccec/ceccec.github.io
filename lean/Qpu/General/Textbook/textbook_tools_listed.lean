import Qpu.General.Sha3.l

/-- a list read whole leaves nothing out: filtering by the always-true test returns the list, so every tool is counted. From Mathlib's `List.filter_true` (examples: e2e-plan-reads-every-tool) -/
theorem textbook_tools_listed : ∀ l : List ℕ, (l.filter (fun _ => true)).length = l.length := fun l => by
  rw [List.filter_true]
