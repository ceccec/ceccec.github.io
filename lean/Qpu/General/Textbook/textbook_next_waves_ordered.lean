import Qpu.General.Sha3.w

/-- a wave w precedes a wave v exactly when w + 1 ≤ v. From Mathlib's `Order.add_one_le_iff`, through the instance `Nat.instNoMaxOrder` (examples: repository-machine-next) -/
theorem textbook_next_waves_ordered (w v : Nat) : w + 1 ≤ v ↔ w < v := Order.add_one_le_iff
