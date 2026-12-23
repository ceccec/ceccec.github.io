import Qpu.General.Octave.c
import Qpu.General.Sha3.b

/-- a message is a CL description exactly when all four checks hold: a Boolean conjunction is true exactly when each conjunct is. From Mathlib's `Bool.and_elim_left`, `Bool.and_elim_right` and `Bool.and_intro` (examples: repository-cl-described, repository-cl-one-sentence) -/
theorem textbook_cl_described (a b c d : Bool) : (a && b && c && d) = true ↔ (a = true ∧ b = true ∧ c = true ∧ d = true) :=
  ⟨fun h => ⟨Bool.and_elim_left (Bool.and_elim_left (Bool.and_elim_left h)), Bool.and_elim_right (Bool.and_elim_left (Bool.and_elim_left h)), Bool.and_elim_right (Bool.and_elim_left h), Bool.and_elim_right h⟩,
   fun ⟨ha, hb, hc, hd⟩ => Bool.and_intro (Bool.and_intro (Bool.and_intro ha hb) hc) hd⟩
