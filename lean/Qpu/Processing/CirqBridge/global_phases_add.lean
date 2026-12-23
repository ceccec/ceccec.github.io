import Qpu.General.Sha3.l
import Qpu.General.Vocabulary.I

namespace CirqBridge

/-- The global phases add: the product of `e^{iπ t s}` over the gates is `e^{iπ Σ t s}`, for any exponents and shifts, real ones
among them. From Mathlib's `Complex.exp_list_sum`, `List.map_map`, `List.sum_map_mul_right`, `List.sum_map_mul_left` and
`mul_assoc`. -/
theorem global_phases_add (l : List (ℂ × ℂ)) :
    (l.map fun p => exp (↑Real.pi * p.1 * p.2 * I)).prod = exp (↑Real.pi * (l.map fun p => p.1 * p.2).sum * I) := by
  rw [show (l.map fun p => exp (↑Real.pi * p.1 * p.2 * I)) = (l.map fun p => ↑Real.pi * p.1 * p.2 * I).map exp from by
      rw [List.map_map]; rfl, ← Complex.exp_list_sum, List.sum_map_mul_right, ← List.sum_map_mul_left]
  simp only [mul_assoc]

end CirqBridge
