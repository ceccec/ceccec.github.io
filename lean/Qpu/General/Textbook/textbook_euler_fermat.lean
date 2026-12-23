
/-- Fermat's little theorem: a^(p − 1) = 1 in ZMod p for a prime p and every a ≠ 0, the textbook meaning of the clay relations over powMod. From Mathlib's `ZMod.pow_card_sub_one_eq_one` (examples: clay-register) -/
theorem textbook_euler_fermat (p : Nat) [Fact p.Prime] (a : ZMod p) (ha : a ≠ 0) : a ^ (p - 1) = 1 :=
  ZMod.pow_card_sub_one_eq_one ha
