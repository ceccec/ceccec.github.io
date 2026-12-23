import Qpu.General.MlDsa.omega
import Qpu.General.Octave.c
import Qpu.Physics.HilbertSpace.i

/-- a code of minimum distance d decodes uniquely within ⌊(d − 1)/2⌋ errors: two codewords both that close to a received word are the same codeword (the Hamming code [7, 4, 3]: d = 3 corrects one error). From Mathlib's `hammingDist_pos`, `hammingDist_triangle` and `hammingDist_comm` (examples: ftqc-all) -/
theorem textbook_hamming_code {ι : Type*} [Fintype ι] {β : ι → Type*} [∀ i, DecidableEq (β i)] (d : Nat)
    (c₁ c₂ y : ∀ i, β i) (hd : c₁ ≠ c₂ → d ≤ hammingDist c₁ c₂)
    (h₁ : hammingDist y c₁ ≤ (d - 1) / 2) (h₂ : hammingDist y c₂ ≤ (d - 1) / 2) : c₁ = c₂ := by
  by_contra hne
  have h0 := hammingDist_pos.mpr hne
  have h3 := hammingDist_triangle c₁ y c₂
  rw [hammingDist_comm c₁ y] at h3
  have h4 := hd hne
  omega
