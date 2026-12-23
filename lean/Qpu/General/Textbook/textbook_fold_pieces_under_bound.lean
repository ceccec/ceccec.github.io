import Qpu.Physics.HilbertSpace.i

/-- pieces each within a bound B total at most their number times B, so a text of length L folds into at least L / B pieces (the 40-byte text into four pieces of at most 12, 40 ≤ 4 · 12). From Mathlib's `Finset.sum_le_card_nsmul`, `smul_eq_mul`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` (examples: match-pattern-fold) -/
theorem textbook_fold_pieces_under_bound {ι : Type} (pieces : Finset ι) (len : ι → Nat) (B : Nat) (h : ∀ i ∈ pieces, len i ≤ B) :
  ∑ i ∈ pieces, len i ≤ pieces.card * B := by
  have e := Finset.sum_le_card_nsmul pieces len B h
  rwa [smul_eq_mul] at e
