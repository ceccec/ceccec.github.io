import Qpu.General.Octave.c
import Qpu.General.Sha3.b

/-- the time a gap stood is burned: with truncated subtraction (ℕ among its models), its charge (c − b) + (s − b) never falls as it stands longer, and is zero when cleared within the budget. From Mathlib's `add_le_add_right`, `tsub_le_tsub_right`, `tsub_eq_zero_of_le` and `add_zero` (examples: repository-penalty-annihilate) -/
theorem textbook_penalty_time_burned {α : Type*} [AddCommMonoid α] [PartialOrder α] [CanonicallyOrderedAdd α] [Sub α]
    [OrderedSub α] [AddLeftMono α] (b s s' c : α) (hs : s ≤ s') :
    (c - b) + (s - b) ≤ (c - b) + (s' - b) ∧ (s ≤ b → c ≤ b → (c - b) + (s - b) = 0) :=
  ⟨add_le_add_right (tsub_le_tsub_right hs b) (c - b), fun h1 h2 => by
    rw [tsub_eq_zero_of_le h1, tsub_eq_zero_of_le h2, add_zero]⟩
