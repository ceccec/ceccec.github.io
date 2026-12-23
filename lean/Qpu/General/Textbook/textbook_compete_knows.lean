import Qpu.General.Octave.c

/-- the knowledge of a competition is the product of the competitors and the theorems known, positive when neither is empty. From Mathlib's `mul_pos`, `LinearOrderedCommMonoidWithZero.toPosMulStrictMono` (examples: compete-rules) -/
theorem textbook_compete_knows (c t : Nat) (hc : 0 < c) (ht : 0 < t) : 0 < c * t := mul_pos hc ht
