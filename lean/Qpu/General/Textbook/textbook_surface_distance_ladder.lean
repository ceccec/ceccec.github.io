import Qpu.General.MlDsa.omega
import Qpu.General.Octave.c
import Qpu.Physics.HilbertSpace.i

/-- a distance-d code corrects t errors whenever 2t + 1 ≤ d: two codewords both within t of a received word are the same (d = 3 corrects 1, d = 5 corrects 2, d = 7 corrects 3, the surface code's distance ladder). From Mathlib's `hammingDist_pos`, `hammingDist_triangle` and `hammingDist_comm` (examples: ftqc-all) -/
theorem textbook_surface_distance_ladder {ι : Type*} [Fintype ι] {β : ι → Type*} [∀ i, DecidableEq (β i)]
    (d t : Nat) (ht : 2 * t + 1 ≤ d) (c₁ c₂ y : ∀ i, β i) (hd : c₁ ≠ c₂ → d ≤ hammingDist c₁ c₂)
    (h₁ : hammingDist y c₁ ≤ t) (h₂ : hammingDist y c₂ ≤ t) : c₁ = c₂ := by
  by_contra hne
  have h0 := hammingDist_pos.mpr hne
  have h3 := hammingDist_triangle c₁ y c₂
  rw [hammingDist_comm c₁ y] at h3
  have h4 := hd hne
  omega
