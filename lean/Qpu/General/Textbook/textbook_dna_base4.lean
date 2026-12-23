import Qpu.General.Lattice.n

/-- a pair of digits (hi, lo) in bases m and n is one digit lo + n · hi in base m · n, read back one for one: DNA's A, C, G, T are base 4, so two bases are one hexadecimal nibble (AC = 1, GT = 11) and a UUID of 32 hex holds 64 bases. From Mathlib's `finProdFinEquiv`, `Equiv.symm_apply_apply` and `finProdFinEquiv_apply_val` (examples: fold-dna, fold-dna-decode) -/
theorem textbook_dna_base4 (m n : Nat) (x : Fin m × Fin n) :
    finProdFinEquiv.symm (finProdFinEquiv x) = x ∧ ((finProdFinEquiv x : Fin (m * n)) : Nat) = x.2 + n * x.1 :=
  ⟨finProdFinEquiv.symm_apply_apply x, finProdFinEquiv_apply_val x⟩
