import Qpu.General.Lattice.n

/-- the order of every unit a modulo n divides φ(n), the number of units, so the order Shor's algorithm measures divides the totient: the powers of 7 modulo 15 run 7, 4, 13, 1: the order is 4, which divides φ(15) = 8. From Mathlib's `orderOf_dvd_card` and `ZMod.card_units_eq_totient` (examples: algorithm-shor-15) -/
theorem textbook_shor_fifteen_order (n : Nat) [NeZero n] (a : (ZMod n)ˣ) : orderOf a ∣ Nat.totient n :=
  ZMod.card_units_eq_totient n ▸ orderOf_dvd_card
