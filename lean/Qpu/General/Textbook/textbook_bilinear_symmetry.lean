import Qpu.General.Sha3.b

/-- the commutative law a·b = b·a, the symmetry of the bilinear form (9·6 = 6·9, 7·4 = 4·7; the clay relations qaoaZz a b = qaoaZz b a, the ZZ/X mixer symmetry). From Mathlib's `mul_comm` (examples: clay-register) -/
theorem textbook_bilinear_symmetry (a b : Nat) : a * b = b * a := mul_comm a b
