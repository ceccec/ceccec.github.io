import Qpu.General.Octave.c

/-- the converse of textbook_compete_knows, proved. From Mathlib's `CanonicallyOrderedAdd.mul_pos`, `Nat.instCanonicallyOrderedAdd`, `IsStrictOrderedRing.noZeroDivisors`, `Nat.instIsStrictOrderedRing`, `StarOrderedRing.toExistsAddOfLE` and `Nat.instStarOrderedRing` (examples: compete-rules) -/
@[reflection] theorem textbook_compete_knows_converse (c t : Nat) : (0 < c * t) → (0 < c) ∧ (0 < t) :=
  fun hc => CanonicallyOrderedAdd.mul_pos.mp hc
