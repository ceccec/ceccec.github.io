import Qpu.General.Octave.c
import Qpu.General.Textbook.textbook_hamming_code
import Qpu.Physics.HilbertSpace.i

/-- textbook_hamming_code reflected by its shape (examples: ftqc-all) -/
@[reflection] theorem textbook_hamming_code_reflected {ι : Type*} [Fintype ι] {β : ι → Type*} [∀ i, DecidableEq (β i)] (d : Nat) (c₁ c₂ y : ∀ i, β i) (hd : c₁ ≠ c₂ → d ≤ hammingDist c₁ c₂) (h₁ : hammingDist y c₁ ≤ (d - 1) / 2) (h₂ : hammingDist y c₂ ≤ (d - 1) / 2) : (c₂) = (c₁) := Eq.symm (textbook_hamming_code d c₁ c₂ y hd h₁ h₂)
