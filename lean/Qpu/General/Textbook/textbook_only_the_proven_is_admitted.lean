import Qpu.General.Sha3.w

/-- a width w is rebuilt exactly from its blocks of d and the remainder, d · (w / d) + w % d = w (1000 bits are 125 bytes exactly, and fourteen reflections of 71 bits and six more). From Mathlib's `EuclideanDomain.div_add_mod` (examples: fold-proven) -/
theorem textbook_only_the_proven_is_admitted (w d : Int) : d * (w / d) + w % d = w := EuclideanDomain.div_add_mod w d
