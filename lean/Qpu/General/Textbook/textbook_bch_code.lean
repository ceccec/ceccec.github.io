import Qpu.General.MlDsa.omega
import Qpu.General.Octave.c
import Qpu.Physics.HilbertSpace.i

/-- a code of minimum distance d decodes uniquely up to ⌊(d−1)/2⌋ errors: two codewords within that Hamming distance of one received word are the same codeword (the BCH code [15, 7, 5], length 2⁴ − 1 with 8 parity bits, corrects 2). From Mathlib's `hammingDist_triangle` and `hammingDist_comm` (examples: ftqc-all) -/
theorem textbook_bch_code {ι : Type*} [Fintype ι] {β : ι → Type*} [∀ i, DecidableEq (β i)] (d : ℕ) (hd0 : 0 < d) (c₁ c₂ r : ∀ i, β i) (hd : c₁ ≠ c₂ → d ≤ hammingDist c₁ c₂) (h₁ : hammingDist c₁ r ≤ (d - 1) / 2) (h₂ : hammingDist c₂ r ≤ (d - 1) / 2) : c₁ = c₂ := by
  by_contra hne
  have := hammingDist_triangle c₁ r c₂
  rw [hammingDist_comm r c₂] at this
  have := hd hne
  omega
