import Qpu.General.Sha3.b
import Qpu.Physics.HilbertSpace.i

/-- k searches of at most b results each find at most k · b results, |⋃ t i| ≤ |s| · b (three words, ten servers each: thirty at most). From Mathlib's `Finset.card_biUnion_le_card_mul` (examples: discover-lead-registry) -/
theorem textbook_registry_words_searched {ι α : Type*} [DecidableEq α] (s : Finset ι) (t : ι → Finset α) (b : Nat)
    (h : ∀ i ∈ s, (t i).card ≤ b) : (s.biUnion t).card ≤ s.card * b :=
  Finset.card_biUnion_le_card_mul s t b h
