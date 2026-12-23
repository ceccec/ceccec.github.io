import Qpu.General.Sha3.b
import Qpu.Physics.HilbertSpace.i

/-- combineLeads: a cell below a·b read as its two mixed-radix digits (i / b, i % b) and encoded again is itself, the encoding being a bijection Fin a × Fin b ≃ Fin (a·b); applied radix by radix over [2, 2, 2, 2, 3, 3, 3], the 432 = 2⁴·3³ cells of a432, every lead lands in exactly one cell. From Mathlib's `finProdFinEquiv_symm_apply` and `Equiv.apply_symm_apply` (examples: leads-combinations) -/
theorem textbook_lead_cells (a b : ℕ) (i : Fin (a * b)) : finProdFinEquiv (i.divNat, i.modNat) = i := by
  rw [← finProdFinEquiv_symm_apply, Equiv.apply_symm_apply]
