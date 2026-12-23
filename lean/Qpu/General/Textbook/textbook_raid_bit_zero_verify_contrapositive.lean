import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_raid_bit_zero_verify

/-- the contrapositive of textbook_raid_bit_zero_verify (examples: raid-bit-zero-verify) -/
@[reflection] theorem textbook_raid_bit_zero_verify_contrapositive (v m d b : Nat) : ¬ (m + d + v = b ∧ m + d < b) → ¬ ((v + m + d = b) ∧ (1 ≤ v)) := fun hc hh => hc (textbook_raid_bit_zero_verify v m d b hh.1 hh.2)
