import Qpu.General.Octave.c
import Qpu.General.Textbook.textbook_bch_code
import Qpu.Physics.HilbertSpace.i

/-- textbook_bch_code reflected by its shape (examples: ftqc-all) -/
@[reflection] theorem textbook_bch_code_reflected {ι : Type*} [Fintype ι] {β : ι → Type*} [∀ i, DecidableEq (β i)] (d : ℕ) (hd0 : 0 < d) (c₁ c₂ r : ∀ i, β i) (hd : c₁ ≠ c₂ → d ≤ hammingDist c₁ c₂) (h₁ : hammingDist c₁ r ≤ (d - 1) / 2) (h₂ : hammingDist c₂ r ≤ (d - 1) / 2) : (c₂) = (c₁) := Eq.symm (textbook_bch_code d hd0 c₁ c₂ r hd h₁ h₂)
