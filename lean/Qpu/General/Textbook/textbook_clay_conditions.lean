import Qpu.General.Octave.c
import Qpu.General.Sha3.b

/-- CMI's three conditions are conjoined: their meet is the top exactly when every one is, so a solution is considered only when all three hold. From Mathlib's `inf_eq_top_iff` (examples: compete-rules) -/
theorem textbook_clay_conditions {α : Type*} [SemilatticeInf α] [OrderTop α] (a b c : α) : a ⊓ b ⊓ c = ⊤ → a = ⊤ ∧ b = ⊤ ∧ c = ⊤ := fun h =>
  ⟨(inf_eq_top_iff.mp (inf_eq_top_iff.mp h).1).1, (inf_eq_top_iff.mp (inf_eq_top_iff.mp h).1).2, (inf_eq_top_iff.mp h).2⟩
