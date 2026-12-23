import Qpu.General.MlDsa.k
import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_raid_bit_zero_verify

/-- textbook_raid_bit_zero_verify reflected by its shape (examples: raid-bit-zero-verify) -/
@[reflection] theorem textbook_raid_bit_zero_verify_reflected (v m d b : Nat) (h : v + m + d = b) (k : 1 ≤ v) (σ : Nat) (hσ0 : (b) ≤ σ) : (σ - (b) = σ - (m + d + v)) ∧ (σ - (b) < σ - (m + d)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_raid_bit_zero_verify v m d b h k).1), Nat.sub_lt_sub_left (Nat.lt_of_lt_of_le (textbook_raid_bit_zero_verify v m d b h k).2 hσ0) (textbook_raid_bit_zero_verify v m d b h k).2⟩
