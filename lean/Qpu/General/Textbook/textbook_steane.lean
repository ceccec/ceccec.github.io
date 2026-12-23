import Qpu.General.Lattice.n
import Qpu.General.MlDsa.omega
import Qpu.General.Octave.c

/-- a code of minimum distance d corrects t errors when 2t < d: a word within t of two codewords forces them equal (the Steane code, d = 3, corrects any single-qubit error). From Mathlib's `hammingDist_triangle` (examples: algorithm-steane) -/
theorem textbook_steane {F : Type} [DecidableEq F] {n : ℕ} (d t : ℕ) (c₁ c₂ x : Fin n → F) (hc : c₁ ≠ c₂ → d ≤ hammingDist c₁ c₂) (ht : 2 * t < d) (h1 : hammingDist c₁ x ≤ t) (h2 : hammingDist x c₂ ≤ t) : c₁ = c₂ := by
  by_contra hne
  have := hc hne
  have := hammingDist_triangle c₁ x c₂
  omega
