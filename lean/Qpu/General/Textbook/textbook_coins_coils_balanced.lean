import Qpu.General.Lattice.coins

/-- coins and coils booked in double entry net to zero: debits and credits are both the coins plus the coils, so their difference is nothing. From Mathlib's `tsub_self`, `Nat.instCanonicallyOrderedAdd`, `Nat.instOrderedSub` (examples: repository-reactor, repository-plasma, chat-account) -/
theorem textbook_coins_coils_balanced (coins coils debits credits : Nat) (hd : debits = coins + coils) (hc : credits = coins + coils) : debits - credits = 0 := by
  rw [hd, hc, tsub_self]
