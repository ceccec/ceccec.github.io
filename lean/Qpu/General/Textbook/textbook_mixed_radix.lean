import Qpu.General.Lattice.n

/-- mixed radix: a choice d below n and the rest q are one index d + n · q below m · n, and the index gives them back. From Mathlib's `finProdFinEquiv_apply_val` and `Equiv.symm_apply_apply` (examples: fold-queneau, fold-rosetta, leads-scientific-domains, css-shadcn) -/
theorem textbook_mixed_radix (m n : ℕ) (x : Fin m × Fin n) : (finProdFinEquiv x : ℕ) = x.2 + n * x.1 ∧ finProdFinEquiv.symm (finProdFinEquiv x) = x :=
  ⟨finProdFinEquiv_apply_val x, Equiv.symm_apply_apply finProdFinEquiv x⟩
