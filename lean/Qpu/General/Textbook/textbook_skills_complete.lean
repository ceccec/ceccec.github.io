import Qpu.Physics.Laureate.named

/-- the skills are complete when every toolbox has its skill, the index one more, and the named and unnamed terms make the vocabulary: named + (terms − named) = terms. From Mathlib's `add_tsub_cancel_of_le`, `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `Nat.instOrderedSub` (examples: textbook-scripts-skills) -/
theorem textbook_skills_complete (boxes skilled terms named : Nat) (hs : skilled = boxes) (hn : named ≤ terms) : skilled + 1 = boxes + 1 ∧ named + (terms - named) = terms :=
  ⟨by rw [hs], add_tsub_cancel_of_le hn⟩
