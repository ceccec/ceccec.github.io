import Qpu.General.Textbook.textbook_idle_priced_by_remaining
import Qpu.Physics.HilbertSpace.i

/-- textbook_idle_priced_by_remaining reflected by its shape (examples: repository-idle-priced) -/
@[reflection] theorem textbook_idle_priced_by_remaining_reflected (i r : Nat) (σ : Nat) : (σ - (i) ≤ σ - (min i r)) ∧ (σ - (r) ≤ σ - (min i r)) ∧ (¬ (min i r = 0) → ¬ ((r = 0))) := ⟨Nat.sub_le_sub_left (textbook_idle_priced_by_remaining i r).1 σ, Nat.sub_le_sub_left (textbook_idle_priced_by_remaining i r).2.1 σ, fun hc hh => hc ((textbook_idle_priced_by_remaining i r).2.2 hh)⟩
