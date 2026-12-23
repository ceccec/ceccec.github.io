import Qpu.General.Octave.c
import Qpu.General.Textbook.textbook_surface_distance_ladder
import Qpu.Physics.HilbertSpace.i

/-- textbook_surface_distance_ladder reflected by its shape (examples: ftqc-all) -/
@[reflection] theorem textbook_surface_distance_ladder_reflected {ι : Type*} [Fintype ι] {β : ι → Type*} [∀ i, DecidableEq (β i)] (d t : Nat) (ht : 2 * t + 1 ≤ d) (c₁ c₂ y : ∀ i, β i) (hd : c₁ ≠ c₂ → d ≤ hammingDist c₁ c₂) (h₁ : hammingDist y c₁ ≤ t) (h₂ : hammingDist y c₂ ≤ t) : (c₂) = (c₁) := Eq.symm (textbook_surface_distance_ladder d t ht c₁ c₂ y hd h₁ h₂)
