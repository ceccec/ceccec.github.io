import Qpu.General.Sha3.b
import Qpu.Physics.HilbertSpace.i

/-- slices of a text that never overlap have sizes summing to the whole, and k slices under a bound b hold at most k · b. From Mathlib's `Finset.card_biUnion` and `Finset.card_biUnion_le_card_mul` (examples: fold-slices-exact, fold-unfold-exact) -/
theorem textbook_fold_slices {ι α : Type*} [DecidableEq α] (s : Finset ι) (t : ι → Finset α)
    (h : (s : Set ι).PairwiseDisjoint t) (b : Nat) (hb : ∀ i ∈ s, (t i).card ≤ b) :
    (s.biUnion t).card = ∑ i ∈ s, (t i).card ∧ (s.biUnion t).card ≤ s.card * b :=
  ⟨Finset.card_biUnion h, Finset.card_biUnion_le_card_mul s t b hb⟩
