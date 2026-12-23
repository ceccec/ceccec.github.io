import Qpu.General.Lattice.n
import Qpu.General.Octave.c
import Qpu.General.Textbook.textbook_steane

/-- textbook_steane reflected by its shape (examples: algorithm-steane) -/
@[reflection] theorem textbook_steane_reflected {F : Type} [DecidableEq F] {n : ℕ} (d t : ℕ) (c₁ c₂ x : Fin n → F) (hc : c₁ ≠ c₂ → d ≤ hammingDist c₁ c₂) (ht : 2 * t < d) (h1 : hammingDist c₁ x ≤ t) (h2 : hammingDist x c₂ ≤ t) : (c₂) = (c₁) := Eq.symm (textbook_steane d t c₁ c₂ x hc ht h1 h2)
