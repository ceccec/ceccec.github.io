import Qpu.General.Sha3.capacity
import Qpu.General.Textbook.textbook_sponge_width

/-- textbook_sponge_width reflected by its shape, conjunction (examples: standards-sponge) -/
@[reflection] theorem textbook_sponge_width_reflected (capacity : ℕ) (h : capacity ≤ 1600) : (1600 = 1600 - capacity + capacity) ∧ (6 = Nat.ofDigits 2 [0, 1, 1]) ∧ (31 = Nat.ofDigits 2 [1, 1, 1, 1, 1]) := ⟨Eq.symm (textbook_sponge_width capacity h).1, Eq.symm (textbook_sponge_width capacity h).2.1, Eq.symm (textbook_sponge_width capacity h).2.2⟩
