import Qpu.General.Lattice.n
import Qpu.Physics.HilbertSpace.i

/-- Bernstein–Vazirani: the parity oracle x ↦ s · x over 𝔽₂ⁿ determines the hidden string s, since two strings whose parities agree on every input agree on each basis input and so bit by bit (s = 101 the only one of the 8 three-bit strings). From Mathlib's `dotProduct_single` and `mul_one`, `Nat.fact_prime_two` (examples: algorithm-bernstein-vazirani) -/
theorem textbook_bernstein_vazirani {n : Nat} (s t : Fin n → ZMod 2) (h : ∀ x, s ⬝ᵥ x = t ⬝ᵥ x) : s = t := by
  funext i
  have e := h (Pi.single i 1)
  rwa [dotProduct_single, dotProduct_single, mul_one, mul_one] at e
